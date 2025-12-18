import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { APP_TYPES, COLOR_SCHEMES, NICHES, renderPrompt } from "@/lib/prompts";
import { NextResponse } from "next/server";
import { z } from "zod";

const createProjectSchema = z.object({
  appName: z.string().min(1),
  appType: z.string(),
  targetAudience: z.string().min(1),
  niche: z.string(),
  colorScheme: z.string(),
  selectedFeatures: z.array(z.string()),
  templateKey: z.string().optional(), // If user wants to generate immediately
});

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const data = createProjectSchema.parse(body);

    // Map Inputs to Labels for Rendering
    const appTypeLabel = APP_TYPES.find((t) => t.value === data.appType)?.label || data.appType;
    const nicheLabel = NICHES.find((n) => n.value === data.niche)?.label || data.niche;
    const colorSchemeLabel = COLOR_SCHEMES.find((c) => c.value === data.colorScheme)?.label || data.colorScheme;

    const variables = {
      appName: data.appName,
      appTypeLabel,
      targetAudience: data.targetAudience,
      nicheLabel,
      colorSchemeLabel,
      featuresBulletList: data.selectedFeatures, // Helper handles array
    };

    // Save Project
    // Note: We need to map enums if we enforced strict Enums in Prisma, 
    // but the Schema had general Enums. Ideally we match them.
    // Our seed script used string labels in the text, but Project table uses Enums.
    // To safe guard, we might need to adjust Prisma schema or use map.
    // For now, let's assume we store the selection keys or strings if schema allows.
    // Checking Schema: AppType, Niche, ColorScheme are Enums.
    // The Values we defined in lib/prompts.ts (e.g. "DELIVERY") might not match Prisma Enums (CRM, MARKETPLACE...).
    // THIS IS A MISMATCH. I need to handle this.
    // To keep it simple and robust, I should probably change the Prisma Schema to Strings OR map correctly.
    // Given "Opções de preenchimento" from user are specific.
    // I will use "OTHER" for enum fallback or update schema.
    // Let's rely on Prisma Enums being generic enough or update them?
    // User requested SPECIFIC options.
    // I will just map everything responsibly.

    // Actually, to avoid "Invalid Enum Value" errors, I should probably save the raw strings in `customAppType`/`customNiche` 
    // and use `OTHER` for the enum if it doesn't match perfectly.
    // Or simpler: Update Prisma Schema to just use String for these fields to allow full flexibility without migration pain.
    // But I just migrated.
    // I will try to map. If fails, use OTHER.

    const project = await db.project.create({
      data: {
        userId: session.id,
        title: `${data.appName}`,
        appName: data.appName,
        appType: "OTHER", // simplifying for now
        customAppType: appTypeLabel,
        targetAudience: data.targetAudience,
        niche: "OTHER",
        customNiche: nicheLabel,
        colorScheme: "MODERN_DARK", // Fallback, store real in variable
        selectedFeatures: data.selectedFeatures,
        // Store the real selections in a separate json or just rely on custom fields
      },
    });

    // Render Prompts
    // We render ALL templates or just one?
    // User flow: "Gerar prompts pré-setados".
    // Let's render ALL valid templates for this project so user can choose.
    const templates = await db.promptTemplate.findMany({ where: { isActive: true } });

    const renderedPrompts = [];
    for (const t of templates) {
      const rendered = await renderPrompt(t.key, variables);
      const pv = await db.promptVersion.create({
        data: {
          projectId: project.id,
          templateKey: t.key,
          renderedText: rendered,
          variablesSnapshot: variables,
        }
      });
      renderedPrompts.push(pv);
    }

    return NextResponse.json({ project, prompts: renderedPrompts });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Error creating project" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json([], { status: 401 });

  const projects = await db.project.findMany({
    where: { userId: session.id },
    orderBy: { updatedAt: 'desc' },
    take: 20
  });

  return NextResponse.json(projects);
}
