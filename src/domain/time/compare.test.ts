import { it, describe, expect } from "vitest";
import { before} from "./compare";
import type { TimePoint,SceneEvent,StoryEvent, Suppression } from "../model/types";
import { validationSceneEvents } from "../rules/r2SceneEvent";

const DAY = 1440;
const YEAR = 365*1440;

const day = (n:number): TimePoint=>({at:n*DAY, precision:'day'});
const year = (n: number): TimePoint => ({ at: n * YEAR, precision: 'year' });
const minute = (n: number): TimePoint => ({ at: n, precision: 'minute' });

describe ('before',()=>{
    it('проверяет конец события, даже если его начало неизвестно', () => {
    const scenes = [{ id: 's1', startAt: day(21) }];
    const events: StoryEvent[] = [
        { id: 'e1', name: 'Война', startAt: null, endAt: day(20) },
    ];
    const relations: SceneEvent[] = [
        { sceneId: 's1', eventId: 'e1', relation: 'occurs_during' },
    ];

    const warnings = validationSceneEvents(scenes, events, relations);

    expect(warnings).toHaveLength(1);
    expect(warnings[0]?.message).toBe('сцена позже окончания события');
});
    it('день 5  раньше дня 6',()=>{
        expect(before(day(5),day(6))).toBe(true);
        expect(before(day(6), day(5))).toBe(false);
    });

    it('щдинаковые значения не раньше',()=>{
        expect(before(day(5), day(5))).toBe(false);
    });

    it ('год и день внутри этого года считаются равными',()=>{
        const y = year(1200);
        const d = day (1200*365+64)//65й день этого года(5.03(в феврале 28 дней))
        expect(before(y,d)).toBe(false);
        expect(before(d,y)).toBe(false);
    });

    it('предыдущий год раньше дня следующего',()=>{
        const d = day(1200*365+64);
        expect(before(year(1199),d)).toBe(true);
    });

    it('даты до эпохи(отрицательные) сравниваются верно',()=>{
        expect(before(day(-3),day(-2))).toBe(true);

    });

    it('минуты различаются',()=>{
        expect(before(minute(600), minute(601))).toBe(true);
        expect(before(minute(601), minute(600))).toBe(false);
    })
})


