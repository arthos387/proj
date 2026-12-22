import z, { nullable, string } from "zod";

export const ChapterSchema = z.object({
    id: z.string(),
    title: z.string(),
    order: z.int().min(1),
});

export const TimePointSchema = z.object({
  at: z.number(),
  precision: z.enum(['year', 'month', 'day', 'minute']),
});

export const SceneSchema = z.object({
    id:z.string(),
    title: z.string(),
    chapterId: z.string().nullable(),
    order: z.int().min(1),
    content: z.string(),
    startAt:TimePointSchema.nullable(),
    durationMin:z.number().nullable()
});

export const StoryEventSchema = z.object({
    id:z.string(),
    name:z.string(),
    startAt: TimePointSchema.nullable(),
    endAt: TimePointSchema.nullable()
});

export const SceneEventSchema = z.object({
    sceneId:z.string(),
    eventId: z.string(),
    relation:z.enum(['occurs_during', 'references'])
});

export const SuppressionSchema = z.object({
    id: z.string(),
    fingerprint:z.string(),
    ruleId:z.string(),
    comment: z.string(),
    createdAt: z.string()
})

export const ProjectSchema = z.object({
    chapters: z.record(z.string(), ChapterSchema),
    scenes: z.record(z.string(), SceneSchema),
    events: z.record(z.string(), StoryEventSchema),
    sceneEvents: z.array(SceneEventSchema),
    suppressions: z.array(SuppressionSchema)
});

export const EnvelopeSchema = z.object({
    schemaVersion: z.int(),
    project: ProjectSchema,
    savedAt: z.string().optional()
});
export const TabSchema = z.object({
  id: z.string(),
  name: z.string(),
  project: ProjectSchema,
});

export const WorkspaceSchema = z.object({
  tabs: z.record(z.string(), TabSchema),
  order: z.array(z.string()),
  activeId: z.string(),
});

export const ProjectSchemaV1 = z.object({
    chapters: z.record(z.string(), ChapterSchema),
    scenes: z.record(
        z.string(),
        z.object({
            id:z.string(),
            title:z.string(),
            chapterId:z.string().nullable(),
            order:z.number().int().min(1),
            content:z.string()

        })
    )
})



export type ProjectData = z.infer<typeof ProjectSchema>