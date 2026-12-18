// A shadow menu lets a reporter replace the LED number in a loop.
Blockly.Blocks['lab_led_target'] = {
  init: function() {
    var options = [
      ['🟢 ' + Blockly.Msg.LAB_COLOR_LED_GREEN, 'green'],
      ['🟡 ' + Blockly.Msg.LAB_COLOR_LED_YELLOW, 'yellow'],
      ['🔴 ' + Blockly.Msg.LAB_COLOR_LED_RED, 'red']
    ];
    for (var i = 0; i < 8; i++) {
      options.push([String(i), String(i)]);
    }
    this.jsonInit({
      "message0": "%1",
      "args0": [{"type": "field_dropdown", "name": "LED", "options": options}],
      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_led_set'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.LAB_LED_SET,
      "args0": [
        {"type": "input_value", "name": "STATE"},
        {"type": "input_value", "name": "LED"}
      ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }
};

// Retained for projects saved with separate on/off blocks.
Blockly.Blocks['led_nums'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LED_NUMS",
          "options": [
            [Blockly.Msg.LAB_LED_NUM_0,                               '0'],
            [Blockly.Msg.LAB_LED_NUM_1,                               '1'],
            [Blockly.Msg.LAB_LED_NUM_2,                               '2'],
            [Blockly.Msg.LAB_LED_NUM_3,                               '3'],
            [Blockly.Msg.LAB_LED_NUM_4,                               '4'],
            [Blockly.Msg.LAB_LED_NUM_5,                               '5'],
            [Blockly.Msg.LAB_LED_NUM_6,                               '6'],
            [Blockly.Msg.LAB_LED_NUM_7,                               '7']







          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

// Keep SB3 values in firmware order (red, yellow, green) but draw the
// three lights from left to right as on the board (green, yellow, red).
Blockly.FieldLabLeds = function(colors) {
  this.colors_ = colors;
  this.count_ = colors ? 3 : 8;
  Blockly.FieldLabLeds.superClass_.constructor.call(this, colors ? '000' : '00000000');
};
goog.inherits(Blockly.FieldLabLeds, Blockly.Field);

Blockly.FieldLabLeds.fromJson = function(options) {
  return new Blockly.FieldLabLeds(options['colors']);
};
Blockly.FieldLabLeds.prototype.CURSOR = 'pointer';

Blockly.FieldLabLeds.prototype.render_ = function() {
  if (!this.visible_) {
    this.size_.width = 0;
    return;
  }
  var pitch = 31;
  this.size_.width = pitch * this.count_ + 6;
  this.size_.height = 36;
  if (!this.fieldGroup_) return;
  var svg = Blockly.utils.createSvgElement;
  if (!this.lights_) {
    this.lights_ = [];
    svg('rect', {width: this.size_.width, height: 36, rx: 18, fill: '#414852'}, this.fieldGroup_);
    for (var i = 0; i < this.count_; i++) {
      var position = this.colors_ ? this.count_ - 1 - i : i;
      var x = 3 + pitch * (position + 0.5);
      var group = svg('g', {'pointer-events': 'none'}, this.fieldGroup_);
      var lamp = svg('circle', {cx: x, cy: 18, r: 12, 'stroke-width': 2}, group);
      var label = svg('text', {x: x, y: 23, 'text-anchor': 'middle',
        'font-size': 14, 'font-weight': 'bold', 'font-family': 'Arial,sans-serif'}, group);
      this.lights_.push({lamp: lamp, label: label});
      svg('rect', {x: x - pitch / 2, width: pitch, height: 36, fill: 'transparent',
        'data-led': i, 'pointer-events': 'all'}, this.fieldGroup_);
    }
  }
  var values = this.getValue();
  for (var j = 0; j < this.count_; j++) {
    var on = values.charAt(j) === '1';
    var color = this.colors_ ? ['#ff605a', '#ffda45', '#5ce68b'][j] : '#ff605a';
    var light = this.lights_[j];
    light.lamp.setAttribute('fill', on ? color : '#282f39');
    light.lamp.setAttribute('stroke', this.colors_ || on ? color : '#79838e');
    light.label.setAttribute('fill', on ? '#202731' : '#f1f3f5');
    light.label.textContent = this.colors_ ? (on ? '✓' : '') : String(j);
  }
};

Blockly.FieldLabLeds.prototype.onMouseDown_ = function(e) {
  var index = e.target.getAttribute('data-led');
  this.index_ = index === null ? -1 : Number(index);
  Blockly.FieldLabLeds.superClass_.onMouseDown_.call(this, e);
};

Blockly.FieldLabLeds.prototype.showEditor_ = function() {
  if (!(this.index_ >= 0 && this.index_ < this.count_)) return;
  var bits = this.getValue().split('');
  bits[this.index_] = bits[this.index_] === '1' ? '0' : '1';
  this.setValue(bits.join(''));
};

Blockly.Field.register('field_lab_leds', Blockly.FieldLabLeds);

Blockly.Blocks['lab_led_pattern'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.LAB_LED_PATTERN,
      "args0": [
        {"type": "field_dropdown", "name": "GROUP", "options": [
          [Blockly.Msg.LAB_LED_GROUP_ALL, 'all'],
          [Blockly.Msg.LAB_LED_GROUP_ROW, 'row'],
          [Blockly.Msg.LAB_LED_GROUP_COLORS, 'colors']
        ]},
        {"type": "field_lab_leds", "name": "COLORS", "colors": true},
        {"type": "field_lab_leds", "name": "ROW", "colors": false}
      ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });

    // Keep both fields in the model for undo and SB3, including hidden patterns.
    var row = this.getField('ROW');
    var colors = this.getField('COLORS');
    var group = this.getField('GROUP');
    var setGroup = group.setValue;
    group.setValue = function(value) {
      if (value === null) return;
      row.setVisible(value !== 'colors');
      colors.setVisible(value !== 'row');
      setGroup.call(this, value);
    };
  }
};

Blockly.Blocks['lab_led_turn_on'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_LED_TURN_ON,
    "args0": [
      {
        "type": "input_value",
        "name": "LED_NUMS"
      }
    ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};

Blockly.Blocks['lab_led_turn_off'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_LED_TURN_OFF,
    "args0": [
      {
        "type": "input_value",
        "name": "LED_NUMS"
      }
    ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};


Blockly.Blocks['led_colors'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LED_COLORS",
          "options": [
            [Blockly.Msg.LAB_COLOR_LED_RED,                                   'red'],
            [Blockly.Msg.LAB_COLOR_LED_YELLOW,                                'yellow'],
            [Blockly.Msg.LAB_COLOR_LED_GREEN,                                 'green']







          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};


Blockly.Blocks['lab_color_led_turn_on'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_COLOR_LED_TURN_ON,
    "args0": [
      {
        "type": "input_value",
        "name": "LED_COLORS"
      }
    ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};

Blockly.Blocks['lab_color_led_turn_off'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_COLOR_LED_TURN_OFF,
    "args0": [
      {
        "type": "input_value",
        "name": "LED_COLORS"
      }
    ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};


Blockly.Blocks['lab_sensors'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_SENSORS",
          "options": [
            [Blockly.Msg.LAB_SENSOR_LIGHT,                                    'light'],
            [Blockly.Msg.LAB_SENSOR_SOUND,                                    'sound'],
            [Blockly.Msg.LAB_SENSOR_SLIDER,                                   'slider']







          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_sensor'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_SENSOR,
    "args0": [
      {
        "type": "input_value",
        "name": "LAB_SENSOR"
      }
    ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "output_number"]
    });
  }

};

Blockly.Blocks['button_numbers'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "BUTTON_NUMBERS",
          "options": [

            [Blockly.Msg.LAB_BUTTON_NUM_1,                               '1'],
            [Blockly.Msg.LAB_BUTTON_NUM_2,                               '2'],
            [Blockly.Msg.LAB_BUTTON_NUM_3,                               '3'],
            [Blockly.Msg.LAB_BUTTON_NUM_4,                               '4'],
            [Blockly.Msg.LAB_BUTTON_NUM_5,                               '5']








          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_button_pressed'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_BUTTON_PRESSED,

    "args0": [
      {
        "type": "input_value",
        "name": "BUTTON_NUMBER"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "output_boolean"]
    });
  }

};

Blockly.Blocks['lab_external_sensors'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "EXTERNAL_SENSORS",
          "options": [
            [Blockly.Msg.LAB_EXTERNAL_SENSOR_A0,                                'A0'],
            [Blockly.Msg.LAB_EXTERNAL_SENSOR_A1,                                'A1']









          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_external_sensor'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_EXTERNAL_SENSOR,

    "args0": [
      {
        "type": "input_value",
        "name": "LAB_EXTERNAL_SENSOR"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "output_number"]
    });
  }

};

Blockly.Blocks['lab_analog_pins'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_ANALOG_PINS",
          "options": [
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_0,                               'A0'],
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_1,                               'A1'],
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_2,                               'A2'],
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_3,                               'A3'],
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_4,                               'A4'],
            [Blockly.Msg.LAB_ANALOG_PIN_NUM_5,                               'A5']








          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_analog_pin'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_ANALOG_PIN,

    "args0": [
      {
        "type": "input_value",
        "name": "LAB_ANALOG_PIN"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "output_number"]
    });
  }

};

Blockly.Blocks['lab_digital_pins_stack1'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_DIGITAL_PINS_STACK1",
          "options": [

            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_8,                               'D8'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_9,                               'D9'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_10,                              'D10'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_11,                              'D11'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_12,                              'D12'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_13,                              'D13']








          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_digital_pin'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_DIGITAL_PIN,

    "args0": [
      {
        "type": "input_value",
        "name": "LAB_DIGITAL_PIN"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "output_boolean"]
    });
  }

};

Blockly.Blocks['lab_digital_pins_stack2'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {
    // Both old and new SB3 projects use this shadow for digital and PWM outputs.
    // The parent is only available after Blockly connects the shadow.
    var shadow = this;
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_DIGITAL_PINS_STACK2",
          "options": function() {
            var parent = shadow.getParent();
            var pwm = parent && parent.type === 'lab_digital_pin_set_pwm_value';
            var pins = pwm ? [3, 5, 6] : [2, 3, 4, 5, 6, 7];
            return pins.map(function(pin) {
              return [Blockly.Msg['LAB_DIGITAL_PIN_NUM_' + pin], 'D' + pin];
            });
          }
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_digital_pins_states'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_DIGITAL_PINS_STATES",
          "options": [

            [Blockly.Msg.LAB_DIGITAL_PIN_STATE_ON,                                'on'],
            [Blockly.Msg.LAB_DIGITAL_PIN_STATE_OFF,                               'off']

          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};

Blockly.Blocks['lab_digital_pin_set_on_off'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_DIGITAL_PIN_SET_ON_OFF,

    "args0": [
      {
        "type": "input_value",
        "name": "LAB_DIGITAL_PIN"
      },
      {
        "type": "input_value",
        "name": "LAB_DIGITAL_PIN_STATE"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};

Blockly.Blocks['lab_digital_pins_stack3'] = {
  /**
   * Block.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "LAB_DIGITAL_PINS_STACK3",
          "options": [

            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_3,                               'D3'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_5,                               'D5'],
            [Blockly.Msg.LAB_DIGITAL_PIN_NUM_6,                               'D6']


          ]
        }
      ],

      "colour": Blockly.Colours.laboratory.secondary,
      "colourSecondary": Blockly.Colours.laboratory.secondary,
      "colourTertiary": Blockly.Colours.laboratory.tertiary,
      "extensions": ["output_string"]
    });
  }
};


Blockly.Blocks['lab_digital_pin_set_pwm_value'] = {
  /**
   * Blocks.
   * @this Blockly.Block
   */
  init: function() {
    this.jsonInit({

    "message0": Blockly.Msg.LAB_DIGITAL_PIN_SET_PWM_VALUE,

    "args0": [
      {
        "type": "input_value",
        "name": "LAB_DIGITAL_PIN"
      },
      {
        "type": "input_value",
        "name": "PWM_VALUE"
      }
    ],

      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }

};



Blockly.Blocks['lab_play_note'] = {
  /**
   * Block to motors on for some seconds.
   * @this Blockly.Block
   */
  init: function() {

    this.jsonInit({
      "message0": Blockly.Msg.LAB_PLAY_NOTE,
      "args0": [
        {
          "type": "input_value",
          "name": "LAB_NOTE"
        }
      ],
      "category": Blockly.Categories.laboratory,
      "extensions": ["colours_laboratory", "shape_statement"]
    });
  }
};

Blockly.Blocks['lab_when_button'] = {
  init: function() {
    this.jsonInit({
      message0: Blockly.Msg.LAB_WHEN_BUTTON,
      args0: [
        {type: 'field_dropdown', name: 'BUTTON', options: ['1','2','3','4','5'].map(function(n) {
          return [n, n];
        })},
        {type: 'field_dropdown', name: 'ACTION', options: [
          [Blockly.Msg.LAB_DOWN, 'DOWN'], [Blockly.Msg.LAB_UP, 'UP']
        ]}
      ],
      tooltip: Blockly.Msg.LAB_V3_HINT,
      category: Blockly.Categories.laboratory,
      extensions: ['colours_laboratory', 'shape_hat']
    });
  }
};

Blockly.Blocks['lab_when_sensor'] = {
  init: function() {
    this.jsonInit({
      message0: Blockly.Msg.LAB_WHEN_SENSOR,
      args0: [
        {type: 'field_dropdown', name: 'SENSOR', options: [
          [Blockly.Msg.LAB_SENSOR_LIGHT, 'light'],
          [Blockly.Msg.LAB_SENSOR_SOUND, 'sound'],
          [Blockly.Msg.LAB_SENSOR_SLIDER, 'slider']
        ]},
        {type: 'field_dropdown', name: 'DIRECTION', options: [
          [Blockly.Msg.LAB_ABOVE, 'ABOVE'], [Blockly.Msg.LAB_BELOW, 'BELOW']
        ]},
        {type: 'input_value', name: 'LIMIT'}
      ],
      category: Blockly.Categories.laboratory,
      extensions: ['colours_laboratory', 'shape_hat']
    });
  }
};

Blockly.Blocks['lab_show_level'] = {
  init: function() {
    this.jsonInit({
      message0: Blockly.Msg.LAB_SHOW_LEVEL,
      args0: [{type: 'input_value', name: 'LEVEL'}],
      category: Blockly.Categories.laboratory,
      extensions: ['colours_laboratory', 'shape_statement']
    });
  }
};

Blockly.Blocks['lab_pitch'] = {
  init: function() {
    this.jsonInit({
      message0: '%1',
      args0: [{type: 'field_note', name: 'NOTE', value: 60}],
      outputShape: Blockly.OUTPUT_SHAPE_ROUND,
      output: 'Number',
      colour: Blockly.Colours.textField,
      colourSecondary: Blockly.Colours.textField,
      colourTertiary: Blockly.Colours.textField
    });
    this.getField('NOTE').setValidator(function(n) {
      return String(Math.max(60, Math.min(84, Math.round(Number(n)))));
    });
  }
};

Blockly.Blocks['lab_timed_note'] = {
  init: function() {
    this.jsonInit({
      message0: Blockly.Msg.LAB_TIMED_NOTE,
      args0: [
        {type: 'input_value', name: 'PITCH'},
        {type: 'field_dropdown', name: 'MODE', options: [
          [Blockly.Msg.LAB_FOR_TIME, 'time'], [Blockly.Msg.LAB_HOLD, 'hold']
        ]},
        {type: 'field_dropdown', name: 'KEY', options: ['1','2','3','4','5'].map(function(n) {
          return [n, n];
        })},
        {type: 'input_dummy', name: 'OPTIONS'},
        {type: 'input_value', name: 'SECONDS'},
        {type: 'input_dummy', name: 'UNIT'}
      ],
      category: Blockly.Categories.laboratory,
      extensions: ['colours_laboratory', 'shape_statement']
    });
    var block = this;
    var mode = this.getField('MODE');
    var original = mode.setValue;
    function update(value) {
      var timed = value !== 'hold';
      block.getField('KEY').setVisible(!timed);
      block.getInput('UNIT').setVisible(timed);
      block.getInput('SECONDS').setVisible(timed).forEach(function(child) {
        if (child.rendered !== undefined) child.render();
      });
    }
    mode.setValue = function(value) {
      update(value);
      original.call(this, value);
    };
    update(mode.getValue());
    this.setTooltip(function() {
      return Blockly.Msg.LAB_V3_HINT.replace('3+', mode.getValue() === 'hold' ? '4+' : '3+');
    });
  }
};

Blockly.Blocks['lab_stop_sound'] = {
  init: function() {
    this.jsonInit({
      message0: Blockly.Msg.LAB_STOP_SOUND,
      tooltip: Blockly.Msg.LAB_V3_HINT,
      category: Blockly.Categories.laboratory,
      extensions: ['colours_laboratory', 'shape_statement']
    });
  }
};
