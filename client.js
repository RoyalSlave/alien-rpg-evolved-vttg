(function () {
  'use strict';

  const SYSTEM_ID = 'alien-rpg-evolved';
  const SYSTEM_NAME = 'ALIEN RPG: Evolved Edition (RU)';
  const SYSTEM_VERSION = '0.1.0';

  if (!globalThis.VTTSystems || typeof globalThis.VTTSystems.register !== 'function') {
    console.error('[ALIEN RPG] VTTSystems.register is unavailable.');
    return;
  }

  globalThis.VTTSystems.register(SYSTEM_ID, (api) => {
    const Vue = api.Vue || globalThis.Vue;
    if (!Vue || typeof Vue.h !== 'function') {
      console.error('[ALIEN RPG] Vue runtime is unavailable.');
      return;
    }

    const h = Vue.h;
    const ref = Vue.ref;

    api.defineSystem({
      id: SYSTEM_ID,
      name: SYSTEM_NAME,
      version: SYSTEM_VERSION,
      getConditions: () => [],
      getMacros: () => [],
      getLanguages: () => []
    });

    const Field = (label, model, placeholder) => h('label', { class: 'alien-field' }, [
      h('span', { class: 'alien-field__label' }, label),
      h('input', {
        class: 'alien-input',
        value: model.value,
        placeholder: placeholder || '',
        onInput: (event) => { model.value = event.target.value; }
      })
    ]);

    const StatField = (label, model) => h('label', { class: 'alien-stat' }, [
      h('span', { class: 'alien-stat__label' }, label),
      h('input', {
        class: 'alien-input alien-input--number',
        type: 'number',
        min: 0,
        max: 10,
        value: model.value,
        onInput: (event) => { model.value = event.target.value; }
      })
    ]);

    const CharacterSheet = {
      name: 'AlienEvolvedCharacterSheet',
      setup() {
        const characterName = ref('');
        const playerName = ref('');
        const career = ref('');
        const agenda = ref('');
        const appearance = ref('');
        const attributes = [
          ['Сила', ref('')],
          ['Ловкость', ref('')],
          ['Интеллект', ref('')],
          ['Эмпатия', ref('')]
        ];
        const notes = ref('');

        return () => h('div', { class: 'alien-sheet' }, [
          h('header', { class: 'alien-header' }, [
            h('div', { class: 'alien-brand' }, [
              h('div', { class: 'alien-brand__mark' }, 'W-Y'),
              h('div', [
                h('div', { class: 'alien-brand__name' }, 'WEYLAND-YUTANI'),
                h('div', { class: 'alien-brand__sub' }, 'PERSONNEL RECORDS DIVISION')
              ])
            ]),
            h('div', { class: 'alien-classification' }, 'СЛУЖЕБНОЕ ДОСЬЕ / CREW')
          ]),
          h('div', { class: 'alien-titlebar' }, [
            h('div', { class: 'alien-eyebrow' }, 'COLONIAL OPERATIONS'),
            h('h2', 'ЛИЧНОЕ ДЕЛО СОТРУДНИКА'),
            h('p', 'Регистрационная форма экипажа')
          ]),
          h('section', { class: 'alien-section' }, [
            h('h3', '01 / ИДЕНТИФИКАЦИЯ'),
            h('div', { class: 'alien-grid alien-grid--identity' }, [
              Field('Имя персонажа', characterName, 'Фамилия, имя'),
              Field('Игрок', playerName, 'Имя игрока'),
              Field('Профессия / специализация', career, 'Будет уточнено по Evolved Edition'),
              Field('Личная повестка', agenda, 'Цель персонажа'),
              Field('Внешность', appearance, 'Краткое описание')
            ])
          ]),
          h('section', { class: 'alien-section' }, [
            h('h3', '02 / ХАРАКТЕРИСТИКИ'),
            h('p', { class: 'alien-note' }, 'Поля подготовлены для заполнения. Точные значения и названия будут сверены с книгой Evolved Edition.'),
            h('div', { class: 'alien-stats' }, attributes.map(([label, model]) => StatField(label, model)))
          ]),
          h('section', { class: 'alien-section' }, [
            h('h3', '03 / СОСТОЯНИЕ И СНАРЯЖЕНИЕ'),
            h('div', { class: 'alien-placeholder-grid' }, [
              h('div', { class: 'alien-placeholder' }, [h('b', 'ЗДОРОВЬЕ'), h('span', 'Механика будет добавлена после сверки правил')]),
              h('div', { class: 'alien-placeholder' }, [h('b', 'СТРЕСС'), h('span', 'Механика будет добавлена после сверки правил')]),
              h('div', { class: 'alien-placeholder' }, [h('b', 'СНАРЯЖЕНИЕ'), h('span', 'Список предметов и экипировки')]),
              h('div', { class: 'alien-placeholder' }, [h('b', 'ТАЛАНТЫ'), h('span', 'Список талантов персонажа')])
            ])
          ]),
          h('section', { class: 'alien-section' }, [
            h('h3', '04 / ЗАМЕТКИ'),
            h('textarea', {
              class: 'alien-textarea',
              value: notes.value,
              placeholder: 'Личные заметки, сведения о миссии, контакты...',
              onInput: (event) => { notes.value = event.target.value; }
            })
          ]),
          h('footer', { class: 'alien-footer' }, [
            h('span', 'WEYLAND-YUTANI CORP.'),
            h('span', 'BUILD 0.1.0 / FOUNDATION'),
            h('span', 'ПРОТОТИП — НЕ ФИНАЛЬНЫЕ ПРАВИЛА')
          ])
        ]);
      }
    };

    api.actorSheet({
      actorType: 'character',
      label: 'Персонаж ALIEN RPG',
      component: CharacterSheet
    });
  });
})();