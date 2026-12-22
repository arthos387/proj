import { ur } from "zod/locales";
import { Projectstate } from "../domain/model/types";
import { unwrap, wrap } from "./envelope";
import { findBrokenLinks } from "./integrity";

export function ExportProject(project: Projectstate, name?: string): void {
  const envelope = wrap(project);
  const jsonText = JSON.stringify(envelope, null, 2);

  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const stamp = envelope.savedAt.slice(0, 19).replace(/[:T]/g, '-');
  const base = (name ?? '').trim() || `story-${stamp}`;

  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitize(base)}.json`;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 100);
}

function sanitize(name: string): string {
  return name.replace(/[\\/:*?"<>|]/g, '_');
}


export type ImportResult = 
    |{ok: true; project:Projectstate; issues: string[]}
    |{ok: false; error: string;
    }

export async function importProject(file:File):Promise<ImportResult>{
    let data: unknown;
    try{
        data = JSON.parse(await file.text());
    } catch{
        return {ok: false, error:'файл не JSON'}
    }

    const project = unwrap(data);
    if(!project){
        return{ok:false,error:'не верный формат'}
    }

    return {ok: true,project, issues: findBrokenLinks(project)}
}