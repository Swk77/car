var qrcode = function () {
  var _0 = function (typeNumber, errorCorrectionLevel) {
    var _1 = 0xEC;
    var _2 = 0x11;
    var _3 = typeNumber;
    var _4 = _m6[errorCorrectionLevel];
    var _5 = null;
    var _6 = 0;
    var _7 = null;
    var _8 = [];
    var _9 = {};
    var _a = function (test, maskPattern) {
      _6 = _3 * 4 + 17;
      _5 = function (moduleCount) {
        var _b = new Array(moduleCount);
        for (var _c = 0; _c < moduleCount; _c += 1) {
          _b[_c] = new Array(moduleCount);
          for (var _d = 0; _d < moduleCount; _d += 1) {
            _b[_c][_d] = null;
          }
        }
        return _b;
      }(_6);
      _e(0, 0);
      _e(_6 - 7, 0);
      _e(0, _6 - 7);
      _k();
      _j();
      _r(test, maskPattern);
      if (_3 >= 7) {
        _o(test);
      }
      if (_7 == null) {
        _7 = _3a(_3, _4, _8);
      }
      _v(_7, maskPattern);
    };
    var _e = function (row, col) {
      for (var r = -1; r <= 7; r += 1) {
        if (row + r <= -1 || _6 <= row + r) continue;
        for (var c = -1; c <= 7; c += 1) {
          if (col + c <= -1 || _6 <= col + c) continue;
          if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
            _5[row + r][col + c] = true;
          } else {
            _5[row + r][col + c] = false;
          }
        }
      }
    };
    var _f = function () {
      var _g = 0;
      var _h = 0;
      for (var i = 0; i < 8; i += 1) {
        _a(true, i);
        var _i = _m8['\x67\x65\x74\x4c\x6f\x73\x74\x50\x6f\x69\x6e\x74'](_9);
        if (i == 0 || _g > _i) {
          _g = _i;
          _h = i;
        }
      }
      return _h;
    };
    var _j = function () {
      for (var r = 8; r < _6 - 8; r += 1) {
        if (_5[r][6] != null) {
          continue;
        }
        _5[r][6] = r % 2 == 0;
      }
      for (var c = 8; c < _6 - 8; c += 1) {
        if (_5[6][c] != null) {
          continue;
        }
        _5[6][c] = c % 2 == 0;
      }
    };
    var _k = function () {
      var _l = _m8['\x67\x65\x74\x50\x61\x74\x74\x65\x72\x6e\x50\x6f\x73\x69\x74\x69\x6f\x6e'](_3);
      for (var i = 0; i < _l['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        for (var j = 0; j < _l['\x6c\x65\x6e\x67\x74\x68']; j += 1) {
          var _m = _l[i];
          var _n = _l[j];
          if (_5[_m][_n] != null) {
            continue;
          }
          for (var r = -2; r <= 2; r += 1) {
            for (var c = -2; c <= 2; c += 1) {
              if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                _5[_m + r][_n + c] = true;
              } else {
                _5[_m + r][_n + c] = false;
              }
            }
          }
        }
      }
    };
    var _o = function (test) {
      var _p = _m8['\x67\x65\x74\x42\x43\x48\x54\x79\x70\x65\x4e\x75\x6d\x62\x65\x72'](_3);
      for (var i = 0; i < 18; i += 1) {
        var _q = !test && (_p >> i & 1) == 1;
        _5[Math['\x66\x6c\x6f\x6f\x72'](i / 3)][i % 3 + _6 - 8 - 3] = _q;
      }
      for (var i = 0; i < 18; i += 1) {
        var _q = !test && (_p >> i & 1) == 1;
        _5[i % 3 + _6 - 8 - 3][Math['\x66\x6c\x6f\x6f\x72'](i / 3)] = _q;
      }
    };
    var _r = function (test, maskPattern) {
      var _s = _4 << 3 | maskPattern;
      var _t = _m8['\x67\x65\x74\x42\x43\x48\x54\x79\x70\x65\x49\x6e\x66\x6f'](_s);
      for (var i = 0; i < 15; i += 1) {
        var _u = !test && (_t >> i & 1) == 1;
        if (i < 6) {
          _5[i][8] = _u;
        } else if (i < 8) {
          _5[i + 1][8] = _u;
        } else {
          _5[_6 - 15 + i][8] = _u;
        }
      }
      for (var i = 0; i < 15; i += 1) {
        var _u = !test && (_t >> i & 1) == 1;
        if (i < 8) {
          _5[8][_6 - i - 1] = _u;
        } else if (i < 9) {
          _5[8][15 - i - 1 + 1] = _u;
        } else {
          _5[8][15 - i - 1] = _u;
        }
      }
      _5[_6 - 8][8] = !test;
    };
    var _v = function (data, maskPattern) {
      var _w = -1;
      var _x = _6 - 1;
      var _y = 7;
      var _z = 0;
      var _10 = _m8['\x67\x65\x74\x4d\x61\x73\x6b\x46\x75\x6e\x63\x74\x69\x6f\x6e'](maskPattern);
      for (var col = _6 - 1; col > 0; col -= 2) {
        if (col == 6) col -= 1;
        while (true) {
          for (var c = 0; c < 2; c += 1) {
            if (_5[_x][col - c] == null) {
              var _2t = false;
              if (_z < data['\x6c\x65\x6e\x67\x74\x68']) {
                _2t = (data[_z] >>> _y & 1) == 1;
              }
              var _2u = _10(_x, col - c);
              if (_2u) {
                _2t = !_2t;
              }
              _5[_x][col - c] = _2t;
              _y -= 1;
              if (_y == -1) {
                _z += 1;
                _y = 7;
              }
            }
          }
          _x += _w;
          if (_x < 0 || _6 <= _x) {
            _x -= _w;
            _w = -_w;
            break;
          }
        }
      }
    };
    var _2v = function (buffer, rsBlocks) {
      var _2w = 0;
      var _2x = 0;
      var _2y = 0;
      var _2z = new Array(rsBlocks['\x6c\x65\x6e\x67\x74\x68']);
      var _30 = new Array(rsBlocks['\x6c\x65\x6e\x67\x74\x68']);
      for (var r = 0; r < rsBlocks['\x6c\x65\x6e\x67\x74\x68']; r += 1) {
        var _31 = rsBlocks[r]['\x64\x61\x74\x61\x43\x6f\x75\x6e\x74'];
        var _32 = rsBlocks[r]['\x74\x6f\x74\x61\x6c\x43\x6f\x75\x6e\x74'] - _31;
        _2x = Math['\x6d\x61\x78'](_2x, _31);
        _2y = Math['\x6d\x61\x78'](_2y, _32);
        _2z[r] = new Array(_31);
        for (var i = 0; i < _2z[r]['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
          _2z[r][i] = 0xff & buffer['\x67\x65\x74\x42\x75\x66\x66\x65\x72']()[i + _2w];
        }
        _2w += _31;
        var _33 = _m8['\x67\x65\x74\x45\x72\x72\x6f\x72\x43\x6f\x72\x72\x65\x63\x74\x50\x6f\x6c\x79\x6e\x6f\x6d\x69\x61\x6c'](_32);
        var _34 = _213(_2z[r], _33['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() - 1);
        var _35 = _34['\x6d\x6f\x64'](_33);
        _30[r] = new Array(_33['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() - 1);
        for (var i = 0; i < _30[r]['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
          var _36 = i + _35['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() - _30[r]['\x6c\x65\x6e\x67\x74\x68'];
          _30[r][i] = _36 >= 0 ? _35['\x67\x65\x74\x41\x74'](_36) : 0;
        }
      }
      var _37 = 0;
      for (var i = 0; i < rsBlocks['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        _37 += rsBlocks[i]['\x74\x6f\x74\x61\x6c\x43\x6f\x75\x6e\x74'];
      }
      var _38 = new Array(_37);
      var _39 = 0;
      for (var i = 0; i < _2x; i += 1) {
        for (var r = 0; r < rsBlocks['\x6c\x65\x6e\x67\x74\x68']; r += 1) {
          if (i < _2z[r]['\x6c\x65\x6e\x67\x74\x68']) {
            _38[_39] = _2z[r][i];
            _39 += 1;
          }
        }
      }
      for (var i = 0; i < _2y; i += 1) {
        for (var r = 0; r < rsBlocks['\x6c\x65\x6e\x67\x74\x68']; r += 1) {
          if (i < _30[r]['\x6c\x65\x6e\x67\x74\x68']) {
            _38[_39] = _30[r][i];
            _39 += 1;
          }
        }
      }
      return _38;
    };
    var _3a = function (typeNumber, errorCorrectionLevel, dataList) {
      var _3b = _1f8['\x67\x65\x74\x52\x53\x42\x6c\x6f\x63\x6b\x73'](typeNumber, errorCorrectionLevel);
      var _3c = _1hb();
      for (var i = 0; i < dataList['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        var _3d = dataList[i];
        _3c['\x70\x75\x74'](_3d['\x67\x65\x74\x4d\x6f\x64\x65'](), 4);
        _3c['\x70\x75\x74'](_3d['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](), _m8['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73'](_3d['\x67\x65\x74\x4d\x6f\x64\x65'](), typeNumber));
        _3d['\x77\x72\x69\x74\x65'](_3c);
      }
      var _3e = 0;
      for (var i = 0; i < _3b['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        _3e += _3b[i]['\x64\x61\x74\x61\x43\x6f\x75\x6e\x74'];
      }
      if (_3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() > _3e * 8) {
        throw '\u0063\u006f\u0064\u0065\u0020\u006c\u0065\u006e\u0067\u0074\u0068\u0020\u006f\u0076\u0065\u0072\u0066\u006c\u006f\u0077\u002e\u0020\u0028' + _3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() + '\u003e' + _3e * 8 + '\u0029';
      }
      if (_3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() + 4 <= _3e * 8) {
        _3c['\x70\x75\x74'](0, 4);
      }
      while (_3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() % 8 != 0) {
        _3c['\x70\x75\x74\x42\x69\x74'](false);
      }
      while (true) {
        if (_3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() >= _3e * 8) {
          break;
        }
        _3c['\x70\x75\x74'](_1, 8);
        if (_3c['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() >= _3e * 8) {
          break;
        }
        _3c['\x70\x75\x74'](_2, 8);
      }
      return _2v(_3c, _3b);
    };
    _9['\x61\x64\x64\x44\x61\x74\x61'] = function (data, mode) {
      mode = mode || '\u0042\u0079\u0074\u0065';
      var _3f = null;
      switch (mode) {
        case '\u004e\u0075\u006d\u0065\u0072\u0069\u0063':
          _3f = _1hh(data);
          break;
        case '\u0041\u006c\u0070\u0068\u0061\u006e\u0075\u006d\u0065\u0072\u0069\u0063':
          _3f = _1l7(data);
          break;
        case '\u0042\u0079\u0074\u0065':
          _3f = _1lc(data);
          break;
        case '\u004b\u0061\u006e\u006a\u0069':
          _3f = _1lh(data);
          break;
        default:
          throw '\u006d\u006f\u0064\u0065\u003a' + mode;
      }
      _8['\x70\x75\x73\x68'](_3f);
      _7 = null;
    };
    _9['\x69\x73\x44\x61\x72\x6b'] = function (row, col) {
      if (row < 0 || _6 <= row || col < 0 || _6 <= col) {
        throw row + '\u002c' + col;
      }
      return _5[row][col];
    };
    _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74'] = function () {
      return _6;
    };
    _9['\x6d\x61\x6b\x65'] = function () {
      if (_3 < 1) {
        var _3g = 1;
        for (; _3g < 40; _3g++) {
          var _3h = _1f8['\x67\x65\x74\x52\x53\x42\x6c\x6f\x63\x6b\x73'](_3g, _4);
          var _3i = _1hb();
          for (var i = 0; i < _8['\x6c\x65\x6e\x67\x74\x68']; i++) {
            var _3j = _8[i];
            _3i['\x70\x75\x74'](_3j['\x67\x65\x74\x4d\x6f\x64\x65'](), 4);
            _3i['\x70\x75\x74'](_3j['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](), _m8['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73'](_3j['\x67\x65\x74\x4d\x6f\x64\x65'](), _3g));
            _3j['\x77\x72\x69\x74\x65'](_3i);
          }
          var _3k = 0;
          for (var i = 0; i < _3h['\x6c\x65\x6e\x67\x74\x68']; i++) {
            _3k += _3h[i]['\x64\x61\x74\x61\x43\x6f\x75\x6e\x74'];
          }
          if (_3i['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73']() <= _3k * 8) {
            break;
          }
        }
        _3 = _3g;
      }
      _a(false, _f());
    };
    _9['\x63\x72\x65\x61\x74\x65\x54\x61\x62\x6c\x65\x54\x61\x67'] = function (cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? cellSize * 4 : margin;
      var _3l = '';
      _3l += '\u003c\u0074\u0061\u0062\u006c\u0065\u0020\u0073\u0074\u0079\u006c\u0065\u003d\u0022';
      _3l += '\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0077\u0069\u0064\u0074\u0068\u003a\u0020\u0030\u0070\u0078\u003b\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0073\u0074\u0079\u006c\u0065\u003a\u0020\u006e\u006f\u006e\u0065\u003b';
      _3l += '\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0063\u006f\u006c\u006c\u0061\u0070\u0073\u0065\u003a\u0020\u0063\u006f\u006c\u006c\u0061\u0070\u0073\u0065\u003b';
      _3l += '\u0020\u0070\u0061\u0064\u0064\u0069\u006e\u0067\u003a\u0020\u0030\u0070\u0078\u003b\u0020\u006d\u0061\u0072\u0067\u0069\u006e\u003a\u0020' + margin + '\u0070\u0078\u003b';
      _3l += '\u0022\u003e';
      _3l += '\u003c\u0074\u0062\u006f\u0064\u0079\u003e';
      for (var r = 0; r < _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74'](); r += 1) {
        _3l += '\u003c\u0074\u0072\u003e';
        for (var c = 0; c < _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74'](); c += 1) {
          _3l += '\u003c\u0074\u0064\u0020\u0073\u0074\u0079\u006c\u0065\u003d\u0022';
          _3l += '\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0077\u0069\u0064\u0074\u0068\u003a\u0020\u0030\u0070\u0078\u003b\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0073\u0074\u0079\u006c\u0065\u003a\u0020\u006e\u006f\u006e\u0065\u003b';
          _3l += '\u0020\u0062\u006f\u0072\u0064\u0065\u0072\u002d\u0063\u006f\u006c\u006c\u0061\u0070\u0073\u0065\u003a\u0020\u0063\u006f\u006c\u006c\u0061\u0070\u0073\u0065\u003b';
          _3l += '\u0020\u0070\u0061\u0064\u0064\u0069\u006e\u0067\u003a\u0020\u0030\u0070\u0078\u003b\u0020\u006d\u0061\u0072\u0067\u0069\u006e\u003a\u0020\u0030\u0070\u0078\u003b';
          _3l += '\u0020\u0077\u0069\u0064\u0074\u0068\u003a\u0020' + cellSize + '\u0070\u0078\u003b';
          _3l += '\u0020\u0068\u0065\u0069\u0067\u0068\u0074\u003a\u0020' + cellSize + '\u0070\u0078\u003b';
          _3l += '\u0020\u0062\u0061\u0063\u006b\u0067\u0072\u006f\u0075\u006e\u0064\u002d\u0063\u006f\u006c\u006f\u0072\u003a\u0020';
          _3l += _9['\x69\x73\x44\x61\x72\x6b'](r, c) ? '\u0023\u0030\u0030\u0030\u0030\u0030\u0030' : '\u0023\u0066\u0066\u0066\u0066\u0066\u0066';
          _3l += '\u003b';
          _3l += '\u0022\u002f\u003e';
        }
        _3l += '\u003c\u002f\u0074\u0072\u003e';
      }
      _3l += '\u003c\u002f\u0074\u0062\u006f\u0064\u0079\u003e';
      _3l += '\u003c\u002f\u0074\u0061\u0062\u006c\u0065\u003e';
      return _3l;
    };
    _9['\x63\x72\x65\x61\x74\x65\x53\x76\x67\x54\x61\x67'] = function (cellSize, margin, alt, title) {
      var _3m = {};
      if (typeof arguments[0] == '\u006f\u0062\u006a\u0065\u0063\u0074') {
        _3m = arguments[0];
        cellSize = _3m['\x63\x65\x6c\x6c\x53\x69\x7a\x65'];
        margin = _3m['\x6d\x61\x72\x67\x69\x6e'];
        alt = _3m['\x61\x6c\x74'];
        title = _3m['\x74\x69\x74\x6c\x65'];
      }
      cellSize = cellSize || 2;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? cellSize * 4 : margin;
      alt = typeof alt === '\u0073\u0074\u0072\u0069\u006e\u0067' ? {
        text: alt
      } : alt || {};
      alt['\x74\x65\x78\x74'] = alt['\x74\x65\x78\x74'] || null;
      alt['\x69\x64'] = alt['\x74\x65\x78\x74'] ? alt['\x69\x64'] || '\u0071\u0072\u0063\u006f\u0064\u0065\u002d\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006f\u006e' : null;
      title = typeof title === '\u0073\u0074\u0072\u0069\u006e\u0067' ? {
        text: title
      } : title || {};
      title['\x74\x65\x78\x74'] = title['\x74\x65\x78\x74'] || null;
      title['\x69\x64'] = title['\x74\x65\x78\x74'] ? title['\x69\x64'] || '\u0071\u0072\u0063\u006f\u0064\u0065\u002d\u0074\u0069\u0074\u006c\u0065' : null;
      var _3n = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']() * cellSize + margin * 2;
      var c,
        mc,
        r,
        mr,
        _3o = '',
        _3p;
      _3p = '\u006c' + cellSize + '\u002c\u0030\u0020\u0030\u002c' + cellSize + '\u0020\u002d' + cellSize + '\u002c\u0030\u0020\u0030\u002c\u002d' + cellSize + '\u007a\u0020';
      _3o += '\u003c\u0073\u0076\u0067\u0020\u0076\u0065\u0072\u0073\u0069\u006f\u006e\u003d\u0022\u0031\u002e\u0031\u0022\u0020\u0078\u006d\u006c\u006e\u0073\u003d\u0022\u0068\u0074\u0074\u0070\u003a\u002f\u002f\u0077\u0077\u0077\u002e\u0077\u0033\u002e\u006f\u0072\u0067\u002f\u0032\u0030\u0030\u0030\u002f\u0073\u0076\u0067\u0022';
      _3o += !_3m['\x73\x63\x61\x6c\x61\x62\x6c\x65'] ? '\u0020\u0077\u0069\u0064\u0074\u0068\u003d\u0022' + _3n + '\u0070\u0078\u0022\u0020\u0068\u0065\u0069\u0067\u0068\u0074\u003d\u0022' + _3n + '\u0070\u0078\u0022' : '';
      _3o += '\u0020\u0076\u0069\u0065\u0077\u0042\u006f\u0078\u003d\u0022\u0030\u0020\u0030\u0020' + _3n + '\u0020' + _3n + '\u0022\u0020';
      _3o += '\u0020\u0070\u0072\u0065\u0073\u0065\u0072\u0076\u0065\u0041\u0073\u0070\u0065\u0063\u0074\u0052\u0061\u0074\u0069\u006f\u003d\u0022\u0078\u004d\u0069\u006e\u0059\u004d\u0069\u006e\u0020\u006d\u0065\u0065\u0074\u0022';
      _3o += title['\x74\x65\x78\x74'] || alt['\x74\x65\x78\x74'] ? '\u0020\u0072\u006f\u006c\u0065\u003d\u0022\u0069\u006d\u0067\u0022\u0020\u0061\u0072\u0069\u0061\u002d\u006c\u0061\u0062\u0065\u006c\u006c\u0065\u0064\u0062\u0079\u003d\u0022' + _94([title['\x69\x64'], alt['\x69\x64']]['\x6a\x6f\x69\x6e']('\u0020')['\x74\x72\x69\x6d']()) + '\u0022' : '';
      _3o += '\u003e';
      _3o += title['\x74\x65\x78\x74'] ? '\u003c\u0074\u0069\u0074\u006c\u0065\u0020\u0069\u0064\u003d\u0022' + _94(title['\x69\x64']) + '\u0022\u003e' + _94(title['\x74\x65\x78\x74']) + '\u003c\u002f\u0074\u0069\u0074\u006c\u0065\u003e' : '';
      _3o += alt['\x74\x65\x78\x74'] ? '\u003c\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006f\u006e\u0020\u0069\u0064\u003d\u0022' + _94(alt['\x69\x64']) + '\u0022\u003e' + _94(alt['\x74\x65\x78\x74']) + '\u003c\u002f\u0064\u0065\u0073\u0063\u0072\u0069\u0070\u0074\u0069\u006f\u006e\u003e' : '';
      _3o += '\u003c\u0072\u0065\u0063\u0074\u0020\u0077\u0069\u0064\u0074\u0068\u003d\u0022\u0031\u0030\u0030\u0025\u0022\u0020\u0068\u0065\u0069\u0067\u0068\u0074\u003d\u0022\u0031\u0030\u0030\u0025\u0022\u0020\u0066\u0069\u006c\u006c\u003d\u0022\u0077\u0068\u0069\u0074\u0065\u0022\u0020\u0063\u0078\u003d\u0022\u0030\u0022\u0020\u0063\u0079\u003d\u0022\u0030\u0022\u002f\u003e';
      _3o += '\u003c\u0070\u0061\u0074\u0068\u0020\u0064\u003d\u0022';
      for (r = 0; r < _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74'](); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74'](); c += 1) {
          if (_9['\x69\x73\x44\x61\x72\x6b'](r, c)) {
            mc = c * cellSize + margin;
            _3o += '\u004d' + mc + '\u002c' + mr + _3p;
          }
        }
      }
      _3o += '\u0022\u0020\u0073\u0074\u0072\u006f\u006b\u0065\u003d\u0022\u0074\u0072\u0061\u006e\u0073\u0070\u0061\u0072\u0065\u006e\u0074\u0022\u0020\u0066\u0069\u006c\u006c\u003d\u0022\u0062\u006c\u0061\u0063\u006b\u0022\u002f\u003e';
      _3o += '\u003c\u002f\u0073\u0076\u0067\u003e';
      return _3o;
    };
    _9['\x63\x72\x65\x61\x74\x65\x44\x61\x74\x61\x55\x52\x4c'] = function (cellSize, margin) {
      cellSize = cellSize || 2;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? cellSize * 4 : margin;
      var _3q = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']() * cellSize + margin * 2;
      var min = margin;
      var max = _3q - margin;
      return _1xf(_3q, _3q, function (x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math['\x66\x6c\x6f\x6f\x72']((x - min) / cellSize);
          var r = Math['\x66\x6c\x6f\x6f\x72']((y - min) / cellSize);
          return _9['\x69\x73\x44\x61\x72\x6b'](r, c) ? 0 : 1;
        } else {
          return 1;
        }
      });
    };
    _9['\x63\x72\x65\x61\x74\x65\x49\x6d\x67\x54\x61\x67'] = function (cellSize, margin, alt) {
      cellSize = cellSize || 2;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? cellSize * 4 : margin;
      var _7b = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']() * cellSize + margin * 2;
      var img = '';
      img += '\u003c\u0069\u006d\u0067';
      img += '\u0020src="';
      img += _9['\x63\x72\x65\x61\x74\x65\x44\x61\x74\x61\x55\x52\x4c'](cellSize, margin);
      img += '\u0022';
      img += '\u0020width="';
      img += _7b;
      img += '\u0022';
      img += '\u0020height="';
      img += _7b;
      img += '\u0022';
      if (alt) {
        img += '\u0020alt="';
        img += _94(alt);
        img += '\u0022';
      }
      img += '\u002f\u003e';
      return img;
    };
    var _94 = function (s) {
      var _95 = '';
      for (var i = 0; i < s['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        var c = s['\x63\x68\x61\x72\x41\x74'](i);
        switch (c) {
          case '\u003c':
            _95 += '\u0026\u006c\u0074\u003b';
            break;
          case '\u003e':
            _95 += '\u0026\u0067\u0074\u003b';
            break;
          case '\u0026':
            _95 += '\u0026\u0061\u006d\u0070\u003b';
            break;
          case '\u0022':
            _95 += '\u0026\u0071\u0075\u006f\u0074\u003b';
            break;
          default:
            _95 += c;
            break;
        }
      }
      return _95;
    };
    var _96 = function (margin) {
      var _97 = 1;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? _97 * 2 : margin;
      var _98 = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']() * _97 + margin * 2;
      var min = margin;
      var max = _98 - margin;
      var y, x, r1, r2, p;
      var _ct = {
        '\u2588\u2588': '\u2588',
        '\u2588\u0020': '\u2580',
        '\u0020\u2588': '\u2584',
        '\u0020\u0020': '\u0020'
      };
      var _cu = {
        '\u2588\u2588': '\u2580',
        '\u2588\u0020': '\u2580',
        '\u0020\u2588': '\u0020',
        '\u0020\u0020': '\u0020'
      };
      var _cv = '';
      for (y = 0; y < _98; y += 2) {
        r1 = Math['\x66\x6c\x6f\x6f\x72']((y - min) / _97);
        r2 = Math['\x66\x6c\x6f\x6f\x72']((y + 1 - min) / _97);
        for (x = 0; x < _98; x += 1) {
          p = '\u2588';
          if (min <= x && x < max && min <= y && y < max && _9['\x69\x73\x44\x61\x72\x6b'](r1, Math['\x66\x6c\x6f\x6f\x72']((x - min) / _97))) {
            p = '\u0020';
          }
          if (min <= x && x < max && min <= y + 1 && y + 1 < max && _9['\x69\x73\x44\x61\x72\x6b'](r2, Math['\x66\x6c\x6f\x6f\x72']((x - min) / _97))) {
            p += '\u0020';
          } else {
            p += '\u2588';
          }
          _cv += margin < 1 && y + 1 >= max ? _cu[p] : _ct[p];
        }
        _cv += '\u000a';
      }
      if (_98 % 2 && margin > 0) {
        return _cv['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](0, _cv['\x6c\x65\x6e\x67\x74\x68'] - _98 - 1) + Array(_98 + 1)['\x6a\x6f\x69\x6e']('\u2580');
      }
      return _cv['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](0, _cv['\x6c\x65\x6e\x67\x74\x68'] - 1);
    };
    _9['\x63\x72\x65\x61\x74\x65\x41\x53\x43\x49\x49'] = function (cellSize, margin) {
      cellSize = cellSize || 1;
      if (cellSize < 2) {
        return _96(margin);
      }
      cellSize -= 1;
      margin = typeof margin == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064' ? cellSize * 2 : margin;
      var _cw = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']() * cellSize + margin * 2;
      var min = margin;
      var max = _cw - margin;
      var y, x, r, p;
      var _gh = Array(cellSize + 1)['\x6a\x6f\x69\x6e']('\u2588\u2588');
      var _gi = Array(cellSize + 1)['\x6a\x6f\x69\x6e']('\u0020\u0020');
      var _gj = '';
      var _gk = '';
      for (y = 0; y < _cw; y += 1) {
        r = Math['\x66\x6c\x6f\x6f\x72']((y - min) / cellSize);
        _gk = '';
        for (x = 0; x < _cw; x += 1) {
          p = 1;
          if (min <= x && x < max && min <= y && y < max && _9['\x69\x73\x44\x61\x72\x6b'](r, Math['\x66\x6c\x6f\x6f\x72']((x - min) / cellSize))) {
            p = 0;
          }
          _gk += p ? _gh : _gi;
        }
        for (r = 0; r < cellSize; r += 1) {
          _gj += _gk + '\u000a';
        }
      }
      return _gj['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](0, _gj['\x6c\x65\x6e\x67\x74\x68'] - 1);
    };
    _9['\x72\x65\x6e\x64\x65\x72\x54\x6f\x32\x64\x43\x6f\x6e\x74\x65\x78\x74'] = function (context, cellSize) {
      cellSize = cellSize || 2;
      var _gl = _9['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']();
      for (var row = 0; row < _gl; row++) {
        for (var col = 0; col < _gl; col++) {
          context['\x66\x69\x6c\x6c\x53\x74\x79\x6c\x65'] = _9['\x69\x73\x44\x61\x72\x6b'](row, col) ? '\u0062\u006c\u0061\u0063\u006b' : '\u0077\u0068\u0069\u0074\u0065';
          context['\x66\x69\x6c\x6c\x52\x65\x63\x74'](row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    };
    return _9;
  };
  _0['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73\x46\x75\x6e\x63\x73'] = {
    '\u0064\u0065\u0066\u0061\u0075\u006c\u0074': function (s) {
      var _k6 = [];
      for (var i = 0; i < s['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        var c = s['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](i);
        _k6['\x70\x75\x73\x68'](c & 0xff);
      }
      return _k6;
    }
  };
  _0['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73'] = _0['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73\x46\x75\x6e\x63\x73']['\u0064\u0065\u0066\u0061\u0075\u006c\u0074'];
  _0['\x63\x72\x65\x61\x74\x65\x53\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73'] = function (unicodeData, numChars) {
    var _k7 = function () {
      var bin = _1pj(unicodeData);
      var _m0 = function () {
        var b = bin['\x72\x65\x61\x64']();
        if (b == -1) throw '\u0065\u006f\u0066';
        return b;
      };
      var _m1 = 0;
      var _m2 = {};
      while (true) {
        var b0 = bin['\x72\x65\x61\x64']();
        if (b0 == -1) break;
        var b1 = _m0();
        var b2 = _m0();
        var b3 = _m0();
        var k = String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](b0 << 8 | b1);
        var v = b2 << 8 | b3;
        _m2[k] = v;
        _m1 += 1;
      }
      if (_m1 != numChars) {
        throw _m1 + '\u0020\u0021\u003d\u0020' + numChars;
      }
      return _m2;
    }();
    var _m3 = '\u003f'['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0);
    return function (s) {
      var _m4 = [];
      for (var i = 0; i < s['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        var c = s['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](i);
        if (c < 128) {
          _m4['\x70\x75\x73\x68'](c);
        } else {
          var b = _k7[s['\x63\x68\x61\x72\x41\x74'](i)];
          if (typeof b == '\u006e\u0075\u006d\u0062\u0065\u0072') {
            if ((b & 0xff) == b) {
              _m4['\x70\x75\x73\x68'](b);
            } else {
              _m4['\x70\x75\x73\x68'](b >>> 8);
              _m4['\x70\x75\x73\x68'](b & 0xff);
            }
          } else {
            _m4['\x70\x75\x73\x68'](_m3);
          }
        }
      }
      return _m4;
    };
  };
  var _m5 = {
    MODE_NUMBER: 1 << 0,
    MODE_ALPHA_NUM: 1 << 1,
    MODE_8BIT_BYTE: 1 << 2,
    MODE_KANJI: 1 << 3
  };
  var _m6 = {
    L: 1,
    M: 0,
    Q: 3,
    H: 2
  };
  var _m7 = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7
  };
  var _m8 = function () {
    var _m9 = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]];
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var _pu = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var _pv = {};
    var _pw = function (data) {
      var _px = 0;
      while (data != 0) {
        _px += 1;
        data >>>= 1;
      }
      return _px;
    };
    _pv['\x67\x65\x74\x42\x43\x48\x54\x79\x70\x65\x49\x6e\x66\x6f'] = function (data) {
      var d = data << 10;
      while (_pw(d) - _pw(G15) >= 0) {
        d ^= G15 << _pw(d) - _pw(G15);
      }
      return (data << 10 | d) ^ _pu;
    };
    _pv['\x67\x65\x74\x42\x43\x48\x54\x79\x70\x65\x4e\x75\x6d\x62\x65\x72'] = function (data) {
      var d = data << 12;
      while (_pw(d) - _pw(G18) >= 0) {
        d ^= G18 << _pw(d) - _pw(G18);
      }
      return data << 12 | d;
    };
    _pv['\x67\x65\x74\x50\x61\x74\x74\x65\x72\x6e\x50\x6f\x73\x69\x74\x69\x6f\x6e'] = function (typeNumber) {
      return _m9[typeNumber - 1];
    };
    _pv['\x67\x65\x74\x4d\x61\x73\x6b\x46\x75\x6e\x63\x74\x69\x6f\x6e'] = function (maskPattern) {
      switch (maskPattern) {
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x30\x30\x30']:
          return function (i, j) {
            return (i + j) % 2 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x30\x30\x31']:
          return function (i, j) {
            return i % 2 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x30\x31\x30']:
          return function (i, j) {
            return j % 3 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x30\x31\x31']:
          return function (i, j) {
            return (i + j) % 3 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x31\x30\x30']:
          return function (i, j) {
            return (Math['\x66\x6c\x6f\x6f\x72'](i / 2) + Math['\x66\x6c\x6f\x6f\x72'](j / 3)) % 2 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x31\x30\x31']:
          return function (i, j) {
            return i * j % 2 + i * j % 3 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x31\x31\x30']:
          return function (i, j) {
            return (i * j % 2 + i * j % 3) % 2 == 0;
          };
        case _m7['\x50\x41\x54\x54\x45\x52\x4e\x31\x31\x31']:
          return function (i, j) {
            return (i * j % 3 + (i + j) % 2) % 2 == 0;
          };
        default:
          throw '\u0062\u0061\u0064\u0020\u006d\u0061\u0073\u006b\u0050\u0061\u0074\u0074\u0065\u0072\u006e\u003a' + maskPattern;
      }
    };
    _pv['\x67\x65\x74\x45\x72\x72\x6f\x72\x43\x6f\x72\x72\x65\x63\x74\x50\x6f\x6c\x79\x6e\x6f\x6d\x69\x61\x6c'] = function (errorCorrectLength) {
      var a = _213([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a['\x6d\x75\x6c\x74\x69\x70\x6c\x79'](_213([1, _17x['\x67\x65\x78\x70'](i)], 0));
      }
      return a;
    };
    _pv['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73'] = function (mode, type) {
      if (1 <= type && type < 10) {
        switch (mode) {
          case _m5['\x4d\x4f\x44\x45\x5f\x4e\x55\x4d\x42\x45\x52']:
            return 10;
          case _m5['\x4d\x4f\x44\x45\x5f\x41\x4c\x50\x48\x41\x5f\x4e\x55\x4d']:
            return 9;
          case _m5['\x4d\x4f\x44\x45\x5f\x38\x42\x49\x54\x5f\x42\x59\x54\x45']:
            return 8;
          case _m5['\x4d\x4f\x44\x45\x5f\x4b\x41\x4e\x4a\x49']:
            return 8;
          default:
            throw '\u006d\u006f\u0064\u0065\u003a' + mode;
        }
      } else if (type < 27) {
        switch (mode) {
          case _m5['\x4d\x4f\x44\x45\x5f\x4e\x55\x4d\x42\x45\x52']:
            return 12;
          case _m5['\x4d\x4f\x44\x45\x5f\x41\x4c\x50\x48\x41\x5f\x4e\x55\x4d']:
            return 11;
          case _m5['\x4d\x4f\x44\x45\x5f\x38\x42\x49\x54\x5f\x42\x59\x54\x45']:
            return 16;
          case _m5['\x4d\x4f\x44\x45\x5f\x4b\x41\x4e\x4a\x49']:
            return 10;
          default:
            throw '\u006d\u006f\u0064\u0065\u003a' + mode;
        }
      } else if (type < 41) {
        switch (mode) {
          case _m5['\x4d\x4f\x44\x45\x5f\x4e\x55\x4d\x42\x45\x52']:
            return 14;
          case _m5['\x4d\x4f\x44\x45\x5f\x41\x4c\x50\x48\x41\x5f\x4e\x55\x4d']:
            return 13;
          case _m5['\x4d\x4f\x44\x45\x5f\x38\x42\x49\x54\x5f\x42\x59\x54\x45']:
            return 16;
          case _m5['\x4d\x4f\x44\x45\x5f\x4b\x41\x4e\x4a\x49']:
            return 12;
          default:
            throw '\u006d\u006f\u0064\u0065\u003a' + mode;
        }
      } else {
        throw '\u0074\u0079\u0070\u0065\u003a' + type;
      }
    };
    _pv['\x67\x65\x74\x4c\x6f\x73\x74\x50\x6f\x69\x6e\x74'] = function (qrcode) {
      var _py = qrcode['\x67\x65\x74\x4d\x6f\x64\x75\x6c\x65\x43\x6f\x75\x6e\x74']();
      var _pz = 0;
      for (var row = 0; row < _py; row += 1) {
        for (var col = 0; col < _py; col += 1) {
          var _tk = 0;
          var _tl = qrcode['\x69\x73\x44\x61\x72\x6b'](row, col);
          for (var r = -1; r <= 1; r += 1) {
            if (row + r < 0 || _py <= row + r) {
              continue;
            }
            for (var c = -1; c <= 1; c += 1) {
              if (col + c < 0 || _py <= col + c) {
                continue;
              }
              if (r == 0 && c == 0) {
                continue;
              }
              if (_tl == qrcode['\x69\x73\x44\x61\x72\x6b'](row + r, col + c)) {
                _tk += 1;
              }
            }
          }
          if (_tk > 5) {
            _pz += 3 + _tk - 5;
          }
        }
      }
      ;
      for (var row = 0; row < _py - 1; row += 1) {
        for (var col = 0; col < _py - 1; col += 1) {
          var _x6 = 0;
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row, col)) _x6 += 1;
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row + 1, col)) _x6 += 1;
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 1)) _x6 += 1;
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row + 1, col + 1)) _x6 += 1;
          if (_x6 == 0 || _x6 == 4) {
            _pz += 3;
          }
        }
      }
      for (var row = 0; row < _py; row += 1) {
        for (var col = 0; col < _py - 6; col += 1) {
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row, col) && !qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 1) && qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 2) && qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 3) && qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 4) && !qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 5) && qrcode['\x69\x73\x44\x61\x72\x6b'](row, col + 6)) {
            _pz += 40;
          }
        }
      }
      for (var col = 0; col < _py; col += 1) {
        for (var row = 0; row < _py - 6; row += 1) {
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row, col) && !qrcode['\x69\x73\x44\x61\x72\x6b'](row + 1, col) && qrcode['\x69\x73\x44\x61\x72\x6b'](row + 2, col) && qrcode['\x69\x73\x44\x61\x72\x6b'](row + 3, col) && qrcode['\x69\x73\x44\x61\x72\x6b'](row + 4, col) && !qrcode['\x69\x73\x44\x61\x72\x6b'](row + 5, col) && qrcode['\x69\x73\x44\x61\x72\x6b'](row + 6, col)) {
            _pz += 40;
          }
        }
      }
      var _14b = 0;
      for (var col = 0; col < _py; col += 1) {
        for (var row = 0; row < _py; row += 1) {
          if (qrcode['\x69\x73\x44\x61\x72\x6b'](row, col)) {
            _14b += 1;
          }
        }
      }
      var _17w = Math['\x61\x62\x73'](100 * _14b / _py / _py - 50) / 5;
      _pz += _17w * 10;
      return _pz;
    };
    return _pv;
  }();
  var _17x = function () {
    var _17y = new Array(256);
    var _17z = new Array(256);
    for (var i = 0; i < 8; i += 1) {
      _17y[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      _17y[i] = _17y[i - 4] ^ _17y[i - 5] ^ _17y[i - 6] ^ _17y[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      _17z[_17y[i]] = i;
    }
    var _180 = {};
    _180['\x67\x6c\x6f\x67'] = function (n) {
      if (n < 1) {
        throw '\u0067\u006c\u006f\u0067\u0028' + n + '\u0029';
      }
      return _17z[n];
    };
    _180['\x67\x65\x78\x70'] = function (n) {
      while (n < 0) {
        n += 255;
      }
      while (n >= 256) {
        n -= 255;
      }
      return _17y[n];
    };
    return _180;
  }();
  function _213(num, shift) {
    if (typeof num['\x6c\x65\x6e\x67\x74\x68'] == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064') {
      throw num['\x6c\x65\x6e\x67\x74\x68'] + '\u002f' + shift;
    }
    var _num = function () {
      var _19t = 0;
      while (_19t < num['\x6c\x65\x6e\x67\x74\x68'] && num[_19t] == 0) {
        _19t += 1;
      }
      var _num = new Array(num['\x6c\x65\x6e\x67\x74\x68'] - _19t + shift);
      for (var i = 0; i < num['\x6c\x65\x6e\x67\x74\x68'] - _19t; i += 1) {
        _num[i] = num[i + _19t];
      }
      return _num;
    }();
    var _1bm = {};
    _1bm['\x67\x65\x74\x41\x74'] = function (index) {
      return _num[index];
    };
    _1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'] = function () {
      return _num['\x6c\x65\x6e\x67\x74\x68'];
    };
    _1bm['\x6d\x75\x6c\x74\x69\x70\x6c\x79'] = function (e) {
      var num = new Array(_1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() + e['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() - 1);
      for (var i = 0; i < _1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](); i += 1) {
        for (var j = 0; j < e['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](); j += 1) {
          num[i + j] ^= _17x['\x67\x65\x78\x70'](_17x['\x67\x6c\x6f\x67'](_1bm['\x67\x65\x74\x41\x74'](i)) + _17x['\x67\x6c\x6f\x67'](e['\x67\x65\x74\x41\x74'](j)));
        }
      }
      return _213(num, 0);
    };
    _1bm['\x6d\x6f\x64'] = function (e) {
      if (_1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() - e['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']() < 0) {
        return _1bm;
      }
      var _1df = _17x['\x67\x6c\x6f\x67'](_1bm['\x67\x65\x74\x41\x74'](0)) - _17x['\x67\x6c\x6f\x67'](e['\x67\x65\x74\x41\x74'](0));
      var num = new Array(_1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68']());
      for (var i = 0; i < _1bm['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](); i += 1) {
        num[i] = _1bm['\x67\x65\x74\x41\x74'](i);
      }
      for (var i = 0; i < e['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'](); i += 1) {
        num[i] ^= _17x['\x67\x65\x78\x70'](_17x['\x67\x6c\x6f\x67'](e['\x67\x65\x74\x41\x74'](i)) + _1df);
      }
      return _213(num, 0)['\x6d\x6f\x64'](e);
    };
    return _1bm;
  }
  ;
  var _1f8 = function () {
    var _1f9 = [[1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9], [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16], [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13], [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9], [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12], [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15], [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14], [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15], [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13], [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16], [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13], [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15], [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12], [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13], [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12, 7, 37, 13], [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16], [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15], [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15], [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14], [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16], [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17], [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13], [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16], [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17], [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16], [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17], [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16], [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16], [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16], [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16], [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16], [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16], [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16], [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17], [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16], [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16], [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16], [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16], [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16], [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]];
    var _1fa = function (totalCount, dataCount) {
      var _1fb = {};
      _1fb['\x74\x6f\x74\x61\x6c\x43\x6f\x75\x6e\x74'] = totalCount;
      _1fb['\x64\x61\x74\x61\x43\x6f\x75\x6e\x74'] = dataCount;
      return _1fb;
    };
    var _1fc = {};
    var _1fd = function (typeNumber, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case _m6['\x4c']:
          return _1f9[(typeNumber - 1) * 4 + 0];
        case _m6['\x4d']:
          return _1f9[(typeNumber - 1) * 4 + 1];
        case _m6['\x51']:
          return _1f9[(typeNumber - 1) * 4 + 2];
        case _m6['\x48']:
          return _1f9[(typeNumber - 1) * 4 + 3];
        default:
          return undefined;
      }
    };
    _1fc['\x67\x65\x74\x52\x53\x42\x6c\x6f\x63\x6b\x73'] = function (typeNumber, errorCorrectionLevel) {
      var _1fe = _1fd(typeNumber, errorCorrectionLevel);
      if (typeof _1fe == '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064') {
        throw '\u0062\u0061\u0064\u0020\u0072\u0073\u0020\u0062\u006c\u006f\u0063\u006b\u0020\u0040\u0020\u0074\u0079\u0070\u0065\u004e\u0075\u006d\u0062\u0065\u0072\u003a' + typeNumber + '\u002f\u0065\u0072\u0072\u006f\u0072\u0043\u006f\u0072\u0072\u0065\u0063\u0074\u0069\u006f\u006e\u004c\u0065\u0076\u0065\u006c\u003a' + errorCorrectionLevel;
      }
      var _1ff = _1fe['\x6c\x65\x6e\x67\x74\x68'] / 3;
      var list = [];
      for (var i = 0; i < _1ff; i += 1) {
        var _1h8 = _1fe[i * 3 + 0];
        var _1h9 = _1fe[i * 3 + 1];
        var _1ha = _1fe[i * 3 + 2];
        for (var j = 0; j < _1h8; j += 1) {
          list['\x70\x75\x73\x68'](_1fa(_1h9, _1ha));
        }
      }
      return list;
    };
    return _1fc;
  }();
  var _1hb = function () {
    var _1hc = [];
    var _1hd = 0;
    var _1he = {};
    _1he['\x67\x65\x74\x42\x75\x66\x66\x65\x72'] = function () {
      return _1hc;
    };
    _1he['\x67\x65\x74\x41\x74'] = function (index) {
      var _1hf = Math['\x66\x6c\x6f\x6f\x72'](index / 8);
      return (_1hc[_1hf] >>> 7 - index % 8 & 1) == 1;
    };
    _1he['\x70\x75\x74'] = function (num, length) {
      for (var i = 0; i < length; i += 1) {
        _1he['\x70\x75\x74\x42\x69\x74']((num >>> length - i - 1 & 1) == 1);
      }
    };
    _1he['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68\x49\x6e\x42\x69\x74\x73'] = function () {
      return _1hd;
    };
    _1he['\x70\x75\x74\x42\x69\x74'] = function (bit) {
      var _1hg = Math['\x66\x6c\x6f\x6f\x72'](_1hd / 8);
      if (_1hc['\x6c\x65\x6e\x67\x74\x68'] <= _1hg) {
        _1hc['\x70\x75\x73\x68'](0);
      }
      if (bit) {
        _1hc[_1hg] |= 0x80 >>> _1hd % 8;
      }
      _1hd += 1;
    };
    return _1he;
  };
  var _1hh = function (data) {
    var _1hi = _m5['\x4d\x4f\x44\x45\x5f\x4e\x55\x4d\x42\x45\x52'];
    var _1hj = data;
    var _1hk = {};
    _1hk['\x67\x65\x74\x4d\x6f\x64\x65'] = function () {
      return _1hi;
    };
    _1hk['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'] = function (buffer) {
      return _1hj['\x6c\x65\x6e\x67\x74\x68'];
    };
    _1hk['\x77\x72\x69\x74\x65'] = function (buffer) {
      var data = _1hj;
      var i = 0;
      while (i + 2 < data['\x6c\x65\x6e\x67\x74\x68']) {
        buffer['\x70\x75\x74'](_1jd(data['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](i, i + 3)), 10);
        i += 3;
      }
      if (i < data['\x6c\x65\x6e\x67\x74\x68']) {
        if (data['\x6c\x65\x6e\x67\x74\x68'] - i == 1) {
          buffer['\x70\x75\x74'](_1jd(data['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](i, i + 1)), 4);
        } else if (data['\x6c\x65\x6e\x67\x74\x68'] - i == 2) {
          buffer['\x70\x75\x74'](_1jd(data['\x73\x75\x62\x73\x74\x72\x69\x6e\x67'](i, i + 2)), 7);
        }
      }
    };
    var _1jd = function (s) {
      var num = 0;
      for (var i = 0; i < s['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        num = num * 10 + _1l6(s['\x63\x68\x61\x72\x41\x74'](i));
      }
      return num;
    };
    var _1l6 = function (c) {
      if ('\u0030' <= c && c <= '\u0039') {
        return c['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0) - '\u0030'['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0);
      }
      throw '\u0069\u006c\u006c\u0065\u0067\u0061\u006c\u0020\u0063\u0068\u0061\u0072\u0020\u003a' + c;
    };
    return _1hk;
  };
  var _1l7 = function (data) {
    var _1l8 = _m5['\x4d\x4f\x44\x45\x5f\x41\x4c\x50\x48\x41\x5f\x4e\x55\x4d'];
    var _1l9 = data;
    var _1la = {};
    _1la['\x67\x65\x74\x4d\x6f\x64\x65'] = function () {
      return _1l8;
    };
    _1la['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'] = function (buffer) {
      return _1l9['\x6c\x65\x6e\x67\x74\x68'];
    };
    _1la['\x77\x72\x69\x74\x65'] = function (buffer) {
      var s = _1l9;
      var i = 0;
      while (i + 1 < s['\x6c\x65\x6e\x67\x74\x68']) {
        buffer['\x70\x75\x74'](_1lb(s['\x63\x68\x61\x72\x41\x74'](i)) * 45 + _1lb(s['\x63\x68\x61\x72\x41\x74'](i + 1)), 11);
        i += 2;
      }
      if (i < s['\x6c\x65\x6e\x67\x74\x68']) {
        buffer['\x70\x75\x74'](_1lb(s['\x63\x68\x61\x72\x41\x74'](i)), 6);
      }
    };
    var _1lb = function (c) {
      if ('\u0030' <= c && c <= '\u0039') {
        return c['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0) - '\u0030'['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0);
      } else if ('\u0041' <= c && c <= '\u005a') {
        return c['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0) - '\u0041'['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0) + 10;
      } else {
        switch (c) {
          case '\u0020':
            return 36;
          case '\u0024':
            return 37;
          case '\u0025':
            return 38;
          case '\u002a':
            return 39;
          case '\u002b':
            return 40;
          case '\u002d':
            return 41;
          case '\u002e':
            return 42;
          case '\u002f':
            return 43;
          case '\u003a':
            return 44;
          default:
            throw '\u0069\u006c\u006c\u0065\u0067\u0061\u006c\u0020\u0063\u0068\u0061\u0072\u0020\u003a' + c;
        }
      }
    };
    return _1la;
  };
  var _1lc = function (data) {
    var _1ld = _m5['\x4d\x4f\x44\x45\x5f\x38\x42\x49\x54\x5f\x42\x59\x54\x45'];
    var _1le = data;
    var _1lf = _0['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73'](data);
    var _1lg = {};
    _1lg['\x67\x65\x74\x4d\x6f\x64\x65'] = function () {
      return _1ld;
    };
    _1lg['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'] = function (buffer) {
      return _1lf['\x6c\x65\x6e\x67\x74\x68'];
    };
    _1lg['\x77\x72\x69\x74\x65'] = function (buffer) {
      for (var i = 0; i < _1lf['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        buffer['\x70\x75\x74'](_1lf[i], 8);
      }
    };
    return _1lg;
  };
  var _1lh = function (data) {
    var _1li = _m5['\x4d\x4f\x44\x45\x5f\x4b\x41\x4e\x4a\x49'];
    var _1lj = data;
    var _1lk = _0['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73\x46\x75\x6e\x63\x73']['\u0053\u004a\u0049\u0053'];
    if (!_1lk) {
      throw '\u0073\u006a\u0069\u0073\u0020\u006e\u006f\u0074\u0020\u0073\u0075\u0070\u0070\u006f\u0072\u0074\u0065\u0064\u002e';
    }
    !function (c, code) {
      var test = _1lk(c);
      if (test['\x6c\x65\x6e\x67\x74\x68'] != 2 || (test[0] << 8 | test[1]) != code) {
        throw '\u0073\u006a\u0069\u0073\u0020\u006e\u006f\u0074\u0020\u0073\u0075\u0070\u0070\u006f\u0072\u0074\u0065\u0064\u002e';
      }
    }('\u53cb', 0x9746);
    var _1nd = _1lk(data);
    var _1ne = {};
    _1ne['\x67\x65\x74\x4d\x6f\x64\x65'] = function () {
      return _1li;
    };
    _1ne['\x67\x65\x74\x4c\x65\x6e\x67\x74\x68'] = function (buffer) {
      return ~~(_1nd['\x6c\x65\x6e\x67\x74\x68'] / 2);
    };
    _1ne['\x77\x72\x69\x74\x65'] = function (buffer) {
      var data = _1nd;
      var i = 0;
      while (i + 1 < data['\x6c\x65\x6e\x67\x74\x68']) {
        var c = (0xff & data[i]) << 8 | 0xff & data[i + 1];
        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw '\u0069\u006c\u006c\u0065\u0067\u0061\u006c\u0020\u0063\u0068\u0061\u0072\u0020\u0061\u0074\u0020' + (i + 1) + '\u002f' + c;
        }
        c = (c >>> 8 & 0xff) * 0xC0 + (c & 0xff);
        buffer['\x70\x75\x74'](c, 13);
        i += 2;
      }
      if (i < data['\x6c\x65\x6e\x67\x74\x68']) {
        throw '\u0069\u006c\u006c\u0065\u0067\u0061\u006c\u0020\u0063\u0068\u0061\u0072\u0020\u0061\u0074\u0020' + (i + 1);
      }
    };
    return _1ne;
  };
  var _1p7 = function () {
    var _1p8 = [];
    var _1p9 = {};
    _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65'] = function (b) {
      _1p8['\x70\x75\x73\x68'](b & 0xff);
    };
    _1p9['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'] = function (i) {
      _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](i);
      _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](i >>> 8);
    };
    _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65\x73'] = function (b, off, len) {
      off = off || 0;
      len = len || b['\x6c\x65\x6e\x67\x74\x68'];
      for (var i = 0; i < len; i += 1) {
        _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](b[i + off]);
      }
    };
    _1p9['\x77\x72\x69\x74\x65\x53\x74\x72\x69\x6e\x67'] = function (s) {
      for (var i = 0; i < s['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        _1p9['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](s['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](i));
      }
    };
    _1p9['\x74\x6f\x42\x79\x74\x65\x41\x72\x72\x61\x79'] = function () {
      return _1p8;
    };
    _1p9['\x74\x6f\x53\x74\x72\x69\x6e\x67'] = function () {
      var s = '';
      s += '\u005b';
      for (var i = 0; i < _1p8['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
        if (i > 0) {
          s += '\u002c';
        }
        s += _1p8[i];
      }
      s += '\u005d';
      return s;
    };
    return _1p9;
  };
  var _1pa = function () {
    var _1pb = 0;
    var _1pc = 0;
    var _1pd = 0;
    var _1pe = '';
    var _1pf = {};
    var _1pg = function (b) {
      _1pe += String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](_1ph(b & 0x3f));
    };
    var _1ph = function (n) {
      if (n < 0) {} else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw '\u006e\u003a' + n;
    };
    _1pf['\x77\x72\x69\x74\x65\x42\x79\x74\x65'] = function (n) {
      _1pb = _1pb << 8 | n & 0xff;
      _1pc += 8;
      _1pd += 1;
      while (_1pc >= 6) {
        _1pg(_1pb >>> _1pc - 6);
        _1pc -= 6;
      }
    };
    _1pf['\x66\x6c\x75\x73\x68'] = function () {
      if (_1pc > 0) {
        _1pg(_1pb << 6 - _1pc);
        _1pb = 0;
        _1pc = 0;
      }
      if (_1pd % 3 != 0) {
        var _1pi = 3 - _1pd % 3;
        for (var i = 0; i < _1pi; i += 1) {
          _1pe += '\u003d';
        }
      }
    };
    _1pf['\x74\x6f\x53\x74\x72\x69\x6e\x67'] = function () {
      return _1pe;
    };
    return _1pf;
  };
  var _1pj = function (str) {
    var _str = str;
    var _pos = 0;
    var _1t4 = 0;
    var _1t5 = 0;
    var _1t6 = {};
    _1t6['\x72\x65\x61\x64'] = function () {
      while (_1t5 < 8) {
        if (_pos >= _str['\x6c\x65\x6e\x67\x74\x68']) {
          if (_1t5 == 0) {
            return -1;
          }
          throw '\u0075\u006e\u0065\u0078\u0070\u0065\u0063\u0074\u0065\u0064\u0020\u0065\u006e\u0064\u0020\u006f\u0066\u0020\u0066\u0069\u006c\u0065\u002e\u002f' + _1t5;
        }
        var c = _str['\x63\x68\x61\x72\x41\x74'](_pos);
        _pos += 1;
        if (c == '\u003d') {
          _1t5 = 0;
          return -1;
        } else if (c['\x6d\x61\x74\x63\x68'](/^\s$/)) {
          continue;
        }
        _1t4 = _1t4 << 6 | _1t7(c['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](0));
        _1t5 += 6;
      }
      var n = _1t4 >>> _1t5 - 8 & 0xff;
      _1t5 -= 8;
      return n;
    };
    var _1t7 = function (c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw '\u0063\u003a' + c;
      }
    };
    return _1t6;
  };
  var _1t8 = function (width, height) {
    var _1t9 = width;
    var _1ta = height;
    var _1tb = new Array(width * height);
    var _1tc = {};
    _1tc['\x73\x65\x74\x50\x69\x78\x65\x6c'] = function (x, y, pixel) {
      _1tb[y * _1t9 + x] = pixel;
    };
    _1tc['\x77\x72\x69\x74\x65'] = function (out) {
      out['\x77\x72\x69\x74\x65\x53\x74\x72\x69\x6e\x67']('\u0047\u0049\u0046\u0038\u0037\u0061');
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](_1t9);
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](_1ta);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0x80);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0x00);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0x00);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0x00);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0xff);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0xff);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0xff);
      out['\x77\x72\x69\x74\x65\x53\x74\x72\x69\x6e\x67']('\u002c');
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](0);
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](0);
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](_1t9);
      out['\x77\x72\x69\x74\x65\x53\x68\x6f\x72\x74'](_1ta);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0);
      var _1td = 2;
      var _1te = _1vc(_1td);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](_1td);
      var _1tf = 0;
      while (_1te['\x6c\x65\x6e\x67\x74\x68'] - _1tf > 255) {
        out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](255);
        out['\x77\x72\x69\x74\x65\x42\x79\x74\x65\x73'](_1te, _1tf, 255);
        _1tf += 255;
      }
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](_1te['\x6c\x65\x6e\x67\x74\x68'] - _1tf);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65\x73'](_1te, _1tf, _1te['\x6c\x65\x6e\x67\x74\x68'] - _1tf);
      out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0x00);
      out['\x77\x72\x69\x74\x65\x53\x74\x72\x69\x6e\x67']('\u003b');
    };
    var _1tg = function (out) {
      var _out = out;
      var _1v9 = 0;
      var _1va = 0;
      var _1vb = {};
      _1vb['\x77\x72\x69\x74\x65'] = function (data, length) {
        if (data >>> length != 0) {
          throw '\u006c\u0065\u006e\u0067\u0074\u0068\u0020\u006f\u0076\u0065\u0072';
        }
        while (_1v9 + length >= 8) {
          _out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](0xff & (data << _1v9 | _1va));
          length -= 8 - _1v9;
          data >>>= 8 - _1v9;
          _1va = 0;
          _1v9 = 0;
        }
        _1va = data << _1v9 | _1va;
        _1v9 = _1v9 + length;
      };
      _1vb['\x66\x6c\x75\x73\x68'] = function () {
        if (_1v9 > 0) {
          _out['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](_1va);
        }
      };
      return _1vb;
    };
    var _1vc = function (lzwMinCodeSize) {
      var _1vd = 1 << lzwMinCodeSize;
      var _1ve = (1 << lzwMinCodeSize) + 1;
      var _1vf = lzwMinCodeSize + 1;
      var _1vg = _1vk();
      for (var i = 0; i < _1vd; i += 1) {
        _1vg['\x61\x64\x64'](String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](i));
      }
      _1vg['\x61\x64\x64'](String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](_1vd));
      _1vg['\x61\x64\x64'](String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](_1ve));
      var _1vh = _1p7();
      var _1vi = _1tg(_1vh);
      _1vi['\x77\x72\x69\x74\x65'](_1vd, _1vf);
      var _1vj = 0;
      var s = String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](_1tb[_1vj]);
      _1vj += 1;
      while (_1vj < _1tb['\x6c\x65\x6e\x67\x74\x68']) {
        var c = String['\x66\x72\x6f\x6d\x43\x68\x61\x72\x43\x6f\x64\x65'](_1tb[_1vj]);
        _1vj += 1;
        if (_1vg['\x63\x6f\x6e\x74\x61\x69\x6e\x73'](s + c)) {
          s = s + c;
        } else {
          _1vi['\x77\x72\x69\x74\x65'](_1vg['\x69\x6e\x64\x65\x78\x4f\x66'](s), _1vf);
          if (_1vg['\x73\x69\x7a\x65']() < 0xfff) {
            if (_1vg['\x73\x69\x7a\x65']() == 1 << _1vf) {
              _1vf += 1;
            }
            _1vg['\x61\x64\x64'](s + c);
          }
          s = c;
        }
      }
      _1vi['\x77\x72\x69\x74\x65'](_1vg['\x69\x6e\x64\x65\x78\x4f\x66'](s), _1vf);
      _1vi['\x77\x72\x69\x74\x65'](_1ve, _1vf);
      _1vi['\x66\x6c\x75\x73\x68']();
      return _1vh['\x74\x6f\x42\x79\x74\x65\x41\x72\x72\x61\x79']();
    };
    var _1vk = function () {
      var _map = {};
      var _1xd = 0;
      var _1xe = {};
      _1xe['\x61\x64\x64'] = function (key) {
        if (_1xe['\x63\x6f\x6e\x74\x61\x69\x6e\x73'](key)) {
          throw '\u0064\u0075\u0070\u0020\u006b\u0065\u0079\u003a' + key;
        }
        _map[key] = _1xd;
        _1xd += 1;
      };
      _1xe['\x73\x69\x7a\x65'] = function () {
        return _1xd;
      };
      _1xe['\x69\x6e\x64\x65\x78\x4f\x66'] = function (key) {
        return _map[key];
      };
      _1xe['\x63\x6f\x6e\x74\x61\x69\x6e\x73'] = function (key) {
        return typeof _map[key] != '\u0075\u006e\u0064\u0065\u0066\u0069\u006e\u0065\u0064';
      };
      return _1xe;
    };
    return _1tc;
  };
  var _1xf = function (width, height, getPixel) {
    var gif = _1t8(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif['\x73\x65\x74\x50\x69\x78\x65\x6c'](x, y, getPixel(x, y));
      }
    }
    var b = _1p7();
    gif['\x77\x72\x69\x74\x65'](b);
    var _1z8 = _1pa();
    var _1z9 = b['\x74\x6f\x42\x79\x74\x65\x41\x72\x72\x61\x79']();
    for (var i = 0; i < _1z9['\x6c\x65\x6e\x67\x74\x68']; i += 1) {
      _1z8['\x77\x72\x69\x74\x65\x42\x79\x74\x65'](_1z9[i]);
    }
    _1z8['\x66\x6c\x75\x73\x68']();
    return '\u0064\u0061\u0074\u0061\u003a\u0069\u006d\u0061\u0067\u0065\u002f\u0067\u0069\u0066\u003b\u0062\u0061\u0073\u0065\u0036\u0034\u002c' + _1z8;
  };
  return _0;
}();
!function () {
  qrcode['\x73\x74\x72\x69\x6e\x67\x54\x6f\x42\x79\x74\x65\x73\x46\x75\x6e\x63\x73']['\u0055\u0054\u0046\u002d\u0038'] = function (s) {
    function _214(str) {
      var utf8 = [];
      for (var i = 0; i < str['\x6c\x65\x6e\x67\x74\x68']; i++) {
        var _212 = str['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](i);
        if (_212 < 0x80) utf8['\x70\x75\x73\x68'](_212);else if (_212 < 0x800) {
          utf8['\x70\x75\x73\x68'](0xc0 | _212 >> 6, 0x80 | _212 & 0x3f);
        } else if (_212 < 0xd800 || _212 >= 0xe000) {
          utf8['\x70\x75\x73\x68'](0xe0 | _212 >> 12, 0x80 | _212 >> 6 & 0x3f, 0x80 | _212 & 0x3f);
        } else {
          i++;
          _212 = 0x10000 + ((_212 & 0x3ff) << 10 | str['\x63\x68\x61\x72\x43\x6f\x64\x65\x41\x74'](i) & 0x3ff);
          utf8['\x70\x75\x73\x68'](0xf0 | _212 >> 18, 0x80 | _212 >> 12 & 0x3f, 0x80 | _212 >> 6 & 0x3f, 0x80 | _212 & 0x3f);
        }
      }
      return utf8;
    }
    return _214(s);
  };
}();
(function (factory) {
  if (typeof define === '\u0066\u0075\u006e\u0063\u0074\u0069\u006f\u006e' && define['\x61\x6d\x64']) {
    define([], factory);
  } else if (typeof exports === '\u006f\u0062\u006a\u0065\u0063\u0074') {
    module['\x65\x78\x70\x6f\x72\x74\x73'] = factory();
  }
})(function () {
  return qrcode;
});