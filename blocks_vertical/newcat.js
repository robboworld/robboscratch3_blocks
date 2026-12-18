'use strict';

goog.provide('Blockly.Blocks.newcat');

goog.require('Blockly.Blocks');
goog.require('Blockly.Colours');
goog.require('Blockly.constants');
goog.require('Blockly.ScratchBlocks.VerticalExtensions');

Blockly.Blocks['high_low'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "HIGH_LOW",
          "options": [
            [Blockly.Msg.NEWCAT_HIGH,                               '1'],
            [Blockly.Msg.NEWCAT_LOW,                               '0']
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
Blockly.Blocks['sosonic'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "SOSONIC",
          "options": [
            ["2",                               '2'],
            ["3",                               '3']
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



Blockly.Blocks['newcat_firstblock'] = {
  init: function() {
    this.jsonInit({
      "message0": "YOUR %1 NUMBER!!!",
      "args0": [
        {
          "type": "input_value",
          "name": "ARG_FOR_BLOCKS_NAME"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};


Blockly.Blocks['shag_type'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "SHAG_TYPE",
          "options": [
            ["полу-",                               '2'],
            ["полно-",                               '1']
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

// Keep the original inputs and labels when opening old stepper projects.
Blockly.Blocks['newcat_shag_init'] = {
  init: function() {
    this.jsonInit({
      "message0": '⚠ ' + Blockly.Msg.NEWCAT_STEPPER_UNSUPPORTED + ' — ' + Blockly.Msg.NEWCAT_SHAG_INIT,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN1"
        },
        {
          "type": "input_value",
          "name": "PIN2"
        },
        {
          "type": "input_value",
          "name": "PIN3"
        },
        {
          "type": "input_value",
          "name": "PIN4"
        },
        {
          "type": "input_value",
          "name": "SHAG_TYPE"
        }
      ],
      "category": Blockly.Categories.newcat,
      "colour": "#8c8c8c",
      "colourSecondary": "#7a7a7a",
      "colourTertiary": "#6a6a6a",
      "extensions": ["shape_statement"]
    });
  }
};


Blockly.Blocks['newcat_set_shag'] = {
  init: function() {
    this.jsonInit({
      "message0": '⚠ ' + Blockly.Msg.NEWCAT_STEPPER_UNSUPPORTED + ' — ' + Blockly.Msg.NEWCAT_SET_SHAG,
      "args0": [
        {
          "type": "input_value",
          "name": "SPEED"
        },
        {
          "type": "input_value",
          "name": "SHAG"
        }
      ],
      "category": Blockly.Categories.newcat,
      "colour": "#8c8c8c",
      "colourSecondary": "#7a7a7a",
      "colourTertiary": "#6a6a6a",
      "extensions": ["shape_statement"]
    });
  }
};

Blockly.Blocks['newcat_set_dig'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_DIG,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        },
        {
          "type": "input_value",
          "name": "HIGH_LOW"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};

Blockly.Blocks['pwm_pins'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "PWM_PINS",
          "options": [
            ["3",                               '3'],
            ["5",                               '5'],
            ["6",                               '6'],
            ["9",                               '9'],
            ["10",                               '10'],
            ["11",                               '11']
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

// Keep the channel letter legible even when the colors are hard to distinguish.
function arduinoRgbChannel(letter, color) {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">' +
      '<circle cx="12" cy="12" r="11" fill="' + color + '" stroke="white"/>' +
      '<text x="12" y="17" font-family="Arial,sans-serif" font-size="14" ' +
      'font-weight="bold" text-anchor="middle" fill="white">' + letter + '</text></svg>';
  return {
    "type": "field_image",
    "src": "data:image/svg+xml," + encodeURIComponent(svg),
    "width": 24, "height": 24, "alt": letter
  };
}

function arduinoRgbBlock(message, suffix) {
  return {
    "message0": message,
    "args0": [
      arduinoRgbChannel('R', '#cf3038'),
      {"type": "input_value", "name": "RED" + suffix},
      arduinoRgbChannel('G', '#00853a'),
      {"type": "input_value", "name": "GREEN" + suffix},
      arduinoRgbChannel('B', '#205ecc'),
      {"type": "input_value", "name": "BLUE" + suffix}
    ],
    "category": Blockly.Categories.newcat,
    "extensions": ["colours_newcat", "shape_statement"]
  };
}

Blockly.Blocks['newcat_rgb_pins'] = {
  init: function() {
    this.jsonInit(arduinoRgbBlock(Blockly.Msg.NEWCAT_RGB_PINS, '_PIN'));
  }
};

Blockly.Blocks['newcat_rgb_color'] = {
  init: function() {
    this.jsonInit(arduinoRgbBlock(Blockly.Msg.NEWCAT_RGB_COLOR, ''));
  }
};

Blockly.Blocks['newcat_set_ana'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_ANA,
      "args0": [
        {
          "type": "input_value",
          "name": "PWM_PINS"
        },
        {
          "type": "input_value",
          "name": "NUM"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};

Blockly.Blocks['newcat_read_ana'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_READ_ANA,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        }],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "output_number"]
    });
  }
};
Blockly.Blocks['pin_anal'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "PIN_ANAL",
          "options": [
    //        ["d0",                               '0'],
  //          ["d1",                               '1'],
    //        ["d2",                               '2'],
      //      ["d3",                               '3'],
        //    ["d4",                               '4'],
          //  ["d5",                               '5'],
//            ["d6",                               '6'],
  //          ["d7",                               '7'],
    //        ["d8",                               '8'],
      //      ["d9",                               '9'],
        //    ["d10",                               '10'],
          //  ["d11",                               '11'],
            //["d12",                               '12'],
          //  ["d13",                               '13'],
            ["a0",                               '14'],
            ["a1",                               '15'],
            ["a2",                               '16'],
            ["a3",                               '17'],
            ["a4",                               '18'],
            ["a5",                               '19']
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
Blockly.Blocks['newcat_go_dig'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_GO_DIG,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        }],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_go_sonic_d9'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_GO_SONIC.replace('%2', 'D9'),
      "args0": [{"type": "input_value", "name": "SOSONIC"}],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};

// Keep PIN2 and any connected reporter when opening a legacy project.
Blockly.Blocks['newcat_go_sonic'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_GO_SONIC.replace('%2', 'D9') + '  (⚠ %2 → D9)',
      "args0": [
        {
          "type": "input_value",
          "name": "SOSONIC"
        },
        {
          "type": "input_value",
          "name": "PIN2"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};

Blockly.Blocks['newcat_go_anal'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_GO_ANAL,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN_ANAL"
        }],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_read_dig'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_READ_DIG,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        }],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "output_boolean"]
    });
  }
};
Blockly.Blocks['newcat_play_sound'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_PLAY_SOUND,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        },
        {
          "type": "input_value",
          "name": "NOTE_TYPE"
        },
        {
          "type": "input_value",
          "name": "NOTE_DURA"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_servo'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SERVO,
      "args0": [
        {
          "type": "input_value",
          "name": "PIN"
        },
        {
          "type": "input_value",
          "name": "ANGLE"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['stolb'] = {
  init: function() {
    this.jsonInit({
      "message0": "%1",
      "args0": [
        {
          "type": "field_dropdown",
          "name": "STOLB",
          "options": [
            ["0",                               '0'],
            ["1",                               '1']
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
Blockly.Blocks['newcat_set_kursor'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_CURSE,
      "args0": [
        {
          "type": "input_value",
          "name": "NUM"
        },
        {
          "type": "input_value",
          "name": "STOLB"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_set_hum'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_HUM,
      "args0": [
        {
          "type": "input_value",
          "name": "NUM"
        },
        {
          "type": "input_value",
          "name": "NUM2"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};

Blockly.Blocks['newcat_set_pult'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_PULT,
      "args0": [
        {
          "type": "input_value",
          "name": "NUM"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_set_text'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_SET_TEXT,
      "args0": [
        {
          "type": "input_value",
          "name": "MESSAGE"
        }
      ],
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
Blockly.Blocks['newcat_init_lcd'] = {
  init: function() {
    this.jsonInit({
      "message0": Blockly.Msg.NEWCAT_INIT_LCD,
      "category": Blockly.Categories.newcat,
      "extensions": ["colours_newcat", "shape_statement"]
    });
  }
};
