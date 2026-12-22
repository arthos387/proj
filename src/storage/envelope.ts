import type { Projectstate } from "../domain/model/types";
import { EnvelopeSchema, ProjectSchemaV1, ProjectSchema } from "./schema";
import type z from "zod";


export const CURRENT_VERSION = 2

export interface Envelope {
    schemaVersion: number;
    savedAt: string;
    project: Projectstate;
}

type V1 = z.infer<typeof ProjectSchemaV1>;


function migrate1to2(p:V1):Projectstate{
  const scenes:Projectstate['scenes']={};
  for (const [id,s] of Object.entries(p.scenes)){
    scenes[id]= {...s,startAt:null,durationMin:null}
  }
  return{
    chapters:p.chapters,
    scenes,events:{}, 
    sceneEvents:[], 
    suppressions:[]};
}

export function wrap(project: Projectstate): Envelope {
  return {
    schemaVersion: CURRENT_VERSION,
    savedAt: new Date().toISOString(),
    project,
  };
}

export function unwrap(raw: unknown): Projectstate | null {
  if (typeof raw !== 'object' || raw === null)return null;
  const {schemaVersion, project} = raw as {
    schemaVersion?: unknown;
    project?:unknown;
  };
  if(typeof schemaVersion !== 'number'||raw ===null)return null;

  if (schemaVersion > CURRENT_VERSION)return null;

  if (schemaVersion ===1){
    const paresed = ProjectSchemaV1.safeParse(project);
    return paresed.success ? migrate1to2(paresed.data):null;
  }

  if (schemaVersion ===2){
    const parsed = ProjectSchema.safeParse(project);
    return parsed.success ? parsed.data :null;
  }
  return null
}