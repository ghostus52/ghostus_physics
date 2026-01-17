const CONSTANTS = {
    PLANCK: 6.62607015e-34,
    GRAVITATIONAL: 6.674e-11,
    LIGHT_SPEED: 3e8,
    PROTON_MASS_AMU: 1.007276,
    NEUTRON_MASS_AMU: 1.008665,
    MEV_PER_AMU: 931.5,
    GRAVITY_ACCELERATION: 9.8,
    HUBBLE_CONSTANT: 70
};

const ICONS = {
    temp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>',
    mass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 13.2L19 8H5L3.6 13.2C1.5 14.6 1.5 17.4 3.6 18.8L5 24H19L20.4 18.8C22.5 17.4 22.5 14.6 20.4 13.2Z"></path><path d="M12 3C13.6569 3 15 4.34315 15 6H9C9 4.34315 10.3431 3 12 3Z"></path></svg>',
    energy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"></path><path d="M6 12v-2"></path><path d="M10 12v-2"></path><path d="M14 12v-2"></path><path d="M18 12v-2"></path></svg>',
    time: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    speed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 12h4"></path><path d="M12 16v4"></path><path d="M12 8V4"></path><path d="M8 12H4"></path></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"></path><path d="M4.93 4.93l14.14 14.14"></path><path d="M19.07 4.93L4.93 19.07"></path></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'
};

const physicsFormulas = {
    thermodynamics: {
        title: "Термодинамика",
        formulas: {
            heat: {
                name: "Нагрев (Q = cmΔt)",
                fields: [
                    { id: "c", label: "Уд. теплоемкость (c)", placeholder: "4200", icon: ICONS.temp, unit: "Дж/кг°C" },
                    { id: "m", label: "Масса (m)", placeholder: "10", icon: ICONS.mass, unit: "кг" },
                    { id: "dt", label: "Разница t°", placeholder: "20", icon: ICONS.temp, unit: "°C" }
                ],
                calculate: v => v.c * v.m * v.dt,
                unit: "Дж",
                describe: r => r > 0 ? "Тепло поглощено :D" : "Тепло выделено"
            },
            efficiency: {
                name: "КПД теплового двигателя",
                fields: [
                    { id: "qin", label: "Получено тепла (Qin)", placeholder: "1000", icon: ICONS.energy, unit: "Дж" },
                    { id: "qout", label: "Отдано тепла (Qout)", placeholder: "600", icon: ICONS.energy, unit: "Дж" }
                ],
                calculate: v => ((v.qin - v.qout) / v.qin) * 100,
                unit: "%",
                describe: () => "Эффективность двигателя"
            },
            melting: {
                name: "Плавление/Кристаллизация",
                fields: [
                    { id: "lambda", label: "Уд. теплота плавления", placeholder: "330000", icon: ICONS.energy, unit: "Дж/кг" },
                    { id: "m", label: "Масса", placeholder: "5", icon: ICONS.mass, unit: "кг" }
                ],
                calculate: v => v.lambda * v.m,
                unit: "Дж",
                describe: () => "Энергия фазового перехода"
            },
            combustion: {
                name: "Сгорание топлива",
                fields: [
                    { id: "q", label: "Уд. теплота сгорания", placeholder: "44000000", icon: ICONS.energy, unit: "Дж/кг" },
                    { id: "m", label: "Масса", placeholder: "1", icon: ICONS.mass, unit: "кг" }
                ],
                calculate: v => v.q * v.m,
                unit: "Дж",
                describe: () => "Выделившаяся энергия"
            }
        }
    },
    mechanics: {
        title: "Механика",
        formulas: {
            kinetic_energy: {
                name: "Кинетическая энергия (E = mv²/2)",
                fields: [
                    { id: "m", label: "Масса (m)", placeholder: "60", icon: ICONS.mass, unit: "кг" },
                    { id: "v", label: "Скорость (v)", placeholder: "10", icon: ICONS.speed, unit: "м/с" }
                ],
                calculate: v => 0.5 * v.m * v.v ** 2,
                unit: "Дж",
                describe: () => "Энергия движения"
            },
            mass_from_kinetic: {
                name: "Найти массу через Eк",
                fields: [
                    { id: "e", label: "Кинетическая энергия", placeholder: "3000", icon: ICONS.energy, unit: "Дж" },
                    { id: "v", label: "Скорость", placeholder: "10", icon: ICONS.speed, unit: "м/с" }
                ],
                calculate: v => (2 * v.e) / v.v ** 2,
                unit: "кг",
                describe: () => "Масса тела :D"
            },
            speed_from_kinetic: {
                name: "Найти скорость через Eк",
                fields: [
                    { id: "e", label: "Кинетическая энергия", placeholder: "3000", icon: ICONS.energy, unit: "Дж" },
                    { id: "m", label: "Масса", placeholder: "60", icon: ICONS.mass, unit: "кг" }
                ],
                calculate: v => Math.sqrt((2 * v.e) / v.m),
                unit: "м/с",
                describe: () => "Скорость движения"
            },
            potential_energy: {
                name: "Потенциальная энергия (E = mgh)",
                fields: [
                    { id: "m", label: "Масса (m)", placeholder: "10", icon: ICONS.mass, unit: "кг" },
                    { id: "h", label: "Высота (h)", placeholder: "5", icon: ICONS.ruler, unit: "м" }
                ],
                calculate: v => v.m * v.h * CONSTANTS.GRAVITY_ACCELERATION,
                unit: "Дж",
                describe: () => "Энергия положения"
            },
            height_from_potential: {
                name: "Найти высоту через Ep",
                fields: [
                    { id: "e", label: "Потенциальная энергия", placeholder: "500", icon: ICONS.energy, unit: "Дж" },
                    { id: "m", label: "Масса", placeholder: "10", icon: ICONS.mass, unit: "кг" }
                ],
                calculate: v => v.e / (v.m * CONSTANTS.GRAVITY_ACCELERATION),
                unit: "м",
                describe: () => "Высота подъема"
            }
        }
    },
    electricity: {
        title: "Электричество",
        formulas: {
            voltage: {
                name: "Закон Ома: Напряжение (U = IR)",
                fields: [
                    { id: "i", label: "Сила тока (I)", placeholder: "2", icon: ICONS.energy, unit: "А" },
                    { id: "r", label: "Сопротивление (R)", placeholder: "10", icon: ICONS.energy, unit: "Ом" }
                ],
                calculate: v => v.i * v.r,
                unit: "В",
                describe: () => "Напряжение на участке"
            },
            current: {
                name: "Закон Ома: Сила тока (I = U/R)",
                fields: [
                    { id: "u", label: "Напряжение (U)", placeholder: "220", icon: ICONS.energy, unit: "В" },
                    { id: "r", label: "Сопротивление (R)", placeholder: "50", icon: ICONS.energy, unit: "Ом" }
                ],
                calculate: v => v.u / v.r,
                unit: "А",
                describe: () => "Сила тока"
            },
            power: {
                name: "Мощность тока (P = UI)",
                fields: [
                    { id: "u", label: "Напряжение (U)", placeholder: "220", icon: ICONS.energy, unit: "В" },
                    { id: "i", label: "Сила тока (I)", placeholder: "5", icon: ICONS.energy, unit: "А" }
                ],
                calculate: v => v.u * v.i,
                unit: "Вт",
                describe: () => "Электрическая мощность"
            },
            work: {
                name: "Работа тока (A = UIt)",
                fields: [
                    { id: "u", label: "Напряжение", placeholder: "220", icon: ICONS.energy, unit: "В" },
                    { id: "i", label: "Сила тока", placeholder: "2", icon: ICONS.energy, unit: "А" },
                    { id: "t", label: "Время", placeholder: "60", icon: ICONS.time, unit: "с" }
                ],
                calculate: v => v.u * v.i * v.t,
                unit: "Дж",
                describe: () => "Совершенная работа"
            },
            current_density: {
                name: "Плотность тока (j = I/S)",
                fields: [
                    { id: "i", label: "Сила тока", placeholder: "10", icon: ICONS.energy, unit: "А" },
                    { id: "s", label: "Площадь сечения", placeholder: "0.005", icon: ICONS.ruler, unit: "м²" }
                ],
                calculate: v => v.i / v.s,
                unit: "А/м²",
                describe: () => "Плотность прохождения заряда"
            }
        }
    },
    kinematics: {
        title: "Кинематика",
        formulas: {
            acceleration: {
                name: "Ускорение (a = Δv/t)",
                fields: [
                    { id: "v1", label: "Конечная скорость", placeholder: "20", icon: ICONS.speed, unit: "м/с" },
                    { id: "v0", label: "Начальная скорость", placeholder: "0", icon: ICONS.speed, unit: "м/с" },
                    { id: "t", label: "Время", placeholder: "5", icon: ICONS.time, unit: "с" }
                ],
                calculate: v => (v.v1 - v.v0) / v.t,
                unit: "м/с²",
                describe: () => "Изменение скорости"
            },
            displacement: {
                name: "Перемещение (S = vt)",
                fields: [
                    { id: "v", label: "Скорость", placeholder: "5", icon: ICONS.speed, unit: "м/с" },
                    { id: "t", label: "Время", placeholder: "10", icon: ICONS.time, unit: "с" }
                ],
                calculate: v => v.v * v.t,
                unit: "м",
                describe: () => "Пройденный путь"
            },
            centripetal: {
                name: "Центростремительное ускорение",
                fields: [
                    { id: "v", label: "Скорость", placeholder: "10", icon: ICONS.speed, unit: "м/с" },
                    { id: "r", label: "Радиус", placeholder: "50", icon: ICONS.ruler, unit: "м" }
                ],
                calculate: v => v.v ** 2 / v.r,
                unit: "м/с²",
                describe: () => "Ускорение при повороте"
            },
            nth_second_distance: {
                name: "Путь за n-ую секунду",
                fields: [
                    { id: "n", label: "Номер секунды (n)", placeholder: "3", icon: ICONS.time, unit: "" },
                    { id: "a", label: "Ускорение", placeholder: "2", icon: ICONS.speed, unit: "м/с²" }
                ],
                calculate: v => (2 * v.n - 1) * v.a / 2,
                unit: "м",
                describe: () => "Путь именно в эту секунду"
            }
        }
    },
    momentum: {
        title: "Импульс",
        formulas: {
            body_momentum: {
                name: "Импульс тела (p = mv)",
                fields: [
                    { id: "m", label: "Масса", placeholder: "50", icon: ICONS.mass, unit: "кг" },
                    { id: "v", label: "Скорость", placeholder: "5", icon: ICONS.speed, unit: "м/с" }
                ],
                calculate: v => v.m * v.v,
                unit: "кг·м/с",
                describe: () => "Количество движения"
            },
            force_impulse: {
                name: "Импульс силы (J = Ft)",
                fields: [
                    { id: "f", label: "Сила", placeholder: "100", icon: ICONS.energy, unit: "Н" },
                    { id: "t", label: "Время", placeholder: "2", icon: ICONS.time, unit: "с" }
                ],
                calculate: v => v.f * v.t,
                unit: "Н·с",
                describe: () => "Изменение импульса"
            }
        }
    },
    quantum: {
        title: "Квантовая физика",
        formulas: {
            photon_energy: {
                name: "Энергия фотона (E = hν)",
                fields: [
                    { id: "f", label: "Частота (ν)", placeholder: "5e14", icon: ICONS.atom, unit: "Гц" }
                ],
                calculate: v => CONSTANTS.PLANCK * v.f,
                unit: "Дж",
                describe: () => "Энергия кванта"
            },
            de_broglie_wavelength: {
                name: "Длина волны де Бройля",
                fields: [
                    { id: "p", label: "Импульс (p)", placeholder: "1e-23", icon: ICONS.atom, unit: "кг·м/с" }
                ],
                calculate: v => CONSTANTS.PLANCK / v.p,
                unit: "м",
                describe: () => "Волновая природа частицы"
            }
        }
    },
    nuclear: {
        title: "Ядерная физика",
        formulas: {
            mass_defect: {
                name: "Дефект массы",
                fields: [
                    { id: "z", label: "Протонов (Z)", placeholder: "2", icon: ICONS.atom, unit: "" },
                    { id: "n", label: "Нейтронов (N)", placeholder: "2", icon: ICONS.atom, unit: "" },
                    { id: "m", label: "Масса ядра", placeholder: "4.0015", icon: ICONS.mass, unit: "а.е.м." }
                ],
                calculate: v => (v.z * CONSTANTS.PROTON_MASS_AMU) + (v.n * CONSTANTS.NEUTRON_MASS_AMU) - v.m,
                unit: "а.е.м.",
                describe: () => "Потерянная масса"
            },
            binding_energy: {
                name: "Энергия связи",
                fields: [
                    { id: "dm", label: "Дефект массы", placeholder: "0.0304", icon: ICONS.atom, unit: "а.е.м." }
                ],
                calculate: v => v.dm * CONSTANTS.MEV_PER_AMU,
                unit: "МэВ",
                describe: () => "Энергия удержания нуклонов"
            }
        }
    },
    astrophysics: {
        title: "Астрофизика",
        formulas: {
            universal_gravity: {
                name: "Закон всемирного тяготения",
                fields: [
                    { id: "m1", label: "Масса 1", placeholder: "1000", icon: ICONS.mass, unit: "кг" },
                    { id: "m2", label: "Масса 2", placeholder: "2000", icon: ICONS.mass, unit: "кг" },
                    { id: "r", label: "Расстояние", placeholder: "10", icon: ICONS.ruler, unit: "м" }
                ],
                calculate: v => (CONSTANTS.GRAVITATIONAL * v.m1 * v.m2) / v.r ** 2,
                unit: "Н",
                describe: () => "Сила притяжения"
            },
            hubble_law: {
                name: "Закон Хаббла",
                fields: [
                    { id: "d", label: "Расстояние до галактики", placeholder: "10", icon: ICONS.star, unit: "Мпк" }
                ],
                calculate: v => CONSTANTS.HUBBLE_CONSTANT * v.d,
                unit: "км/с",
                describe: () => "Скорость удаления"
            }
        }
    }
};

class PhysicsCalculator {
    constructor() {
        this.elements = {
            select: document.getElementById('formula-select'),
            form: document.getElementById('calc-form'),
            resultSection: document.getElementById('result-section'),
            resultValue: document.getElementById('result-value'),
            interpretation: document.getElementById('interpretation-text')
        };
        
        this.initialize();
    }

    initialize() {
        this.buildFormulaSelect();
        this.attachEventListeners();
        this.renderInputFields();
    }

    attachEventListeners() {
        this.elements.select.addEventListener('change', () => this.renderInputFields());
        this.elements.form.addEventListener('submit', e => {
            e.preventDefault();
            this.performCalculation();
        });
    }

    buildFormulaSelect() {
        const fragment = document.createDocumentFragment();
        
        for (const [categoryKey, categoryData] of Object.entries(physicsFormulas)) {
            const optgroup = document.createElement('optgroup');
            optgroup.label = categoryData.title;
            
            for (const [formulaKey, formulaData] of Object.entries(categoryData.formulas)) {
                const option = document.createElement('option');
                option.value = `${categoryKey}:${formulaKey}`;
                option.textContent = formulaData.name;
                optgroup.appendChild(option);
            }
            
            fragment.appendChild(optgroup);
        }
        
        this.elements.select.appendChild(fragment);
    }

    getCurrentFormula() {
        const [category, formula] = this.elements.select.value.split(':');
        return physicsFormulas[category].formulas[formula];
    }

    renderInputFields() {
        this.elements.form.innerHTML = '';
        this.elements.resultSection.classList.add('hidden');
        
        const formula = this.getCurrentFormula();
        const fragment = document.createDocumentFragment();

        for (const field of formula.fields) {
            const inputGroup = this.createInputGroup(field);
            fragment.appendChild(inputGroup);
        }
        
        this.elements.form.appendChild(fragment);
    }

    createInputGroup(field) {
        const wrapper = document.createElement('div');
        wrapper.className = 'input-group';
        
        wrapper.innerHTML = `
            <label for="${field.id}">${field.label}</label>
            <div class="input-wrapper">
                <input type="number" id="${field.id}" step="any" placeholder="${field.placeholder}" required>
                <div class="input-icon-right">
                    ${field.icon}
                    <span>${field.unit}</span>
                </div>
            </div>
        `;
        
        return wrapper;
    }

    performCalculation() {
        const formula = this.getCurrentFormula();
        const inputValues = this.collectInputValues(formula);
        const result = formula.calculate(inputValues);
        
        this.displayResult(result, formula);
    }

    collectInputValues(formula) {
        const values = {};
        
        for (const field of formula.fields) {
            const input = document.getElementById(field.id);
            values[field.id] = parseFloat(input.value) || 0;
        }
        
        return values;
    }

    displayResult(result, formula) {
        const formattedResult = this.formatNumber(result);
        
        this.elements.resultValue.textContent = `${formattedResult} ${formula.unit}`;
        this.elements.interpretation.textContent = formula.describe(result);
        this.elements.resultSection.classList.remove('hidden');
    }

    formatNumber(value) {
        const absValue = Math.abs(value);
        
        if (absValue > 10000 || (absValue < 0.01 && value !== 0)) {
            return value.toExponential(3);
        }
        
        return parseFloat(value.toFixed(4));
    }
}

new PhysicsCalculator();
