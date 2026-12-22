import { describe, it, expect } from 'vitest';
import { createScene } from './createScene';
import type { Projectstate } from '../model/types';
import { emptyState } from '../../tests/fixtures';

describe ( 'createScene', () =>{
    
    it ('добавляет сцену и не меняет ичходное состояние',()=>{
        const state = emptyState();
        const next = createScene(state, {title: 'пир', chapterId: null});
        expect(Object.keys(next.scenes)).toHaveLength(1);
        expect(Object.keys(state.scenes)).toHaveLength(0);
        const [scene] = Object.values(next.scenes);
        expect(scene.startAt).toBeNull();
        expect(scene.durationMin).toBeNull();
    })
})