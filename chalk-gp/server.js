import{createRequire as __cr}from'node:module';const require=__cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod2) => function __require2() {
  try {
    return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
  } catch (e) {
    throw mod2 = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// node_modules/qrcode-generator/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode-generator/qrcode.js"(exports, module) {
    var qrcode2 = (function() {
      var qrcode3 = function(typeNumber, errorCorrectionLevel) {
        var PAD0 = 236;
        var PAD1 = 17;
        var _typeNumber = typeNumber;
        var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
        var _modules = null;
        var _moduleCount = 0;
        var _dataCache = null;
        var _dataList = [];
        var _this = {};
        var makeImpl = function(test, maskPattern) {
          _moduleCount = _typeNumber * 4 + 17;
          _modules = (function(moduleCount) {
            var modules = new Array(moduleCount);
            for (var row = 0; row < moduleCount; row += 1) {
              modules[row] = new Array(moduleCount);
              for (var col = 0; col < moduleCount; col += 1) {
                modules[row][col] = null;
              }
            }
            return modules;
          })(_moduleCount);
          setupPositionProbePattern(0, 0);
          setupPositionProbePattern(_moduleCount - 7, 0);
          setupPositionProbePattern(0, _moduleCount - 7);
          setupPositionAdjustPattern();
          setupTimingPattern();
          setupTypeInfo(test, maskPattern);
          if (_typeNumber >= 7) {
            setupTypeNumber(test);
          }
          if (_dataCache == null) {
            _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
          }
          mapData(_dataCache, maskPattern);
        };
        var setupPositionProbePattern = function(row, col) {
          for (var r = -1; r <= 7; r += 1) {
            if (row + r <= -1 || _moduleCount <= row + r) continue;
            for (var c = -1; c <= 7; c += 1) {
              if (col + c <= -1 || _moduleCount <= col + c) continue;
              if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        };
        var getBestMaskPattern = function() {
          var minLostPoint = 0;
          var pattern = 0;
          for (var i = 0; i < 8; i += 1) {
            makeImpl(true, i);
            var lostPoint = QRUtil.getLostPoint(_this);
            if (i == 0 || minLostPoint > lostPoint) {
              minLostPoint = lostPoint;
              pattern = i;
            }
          }
          return pattern;
        };
        var setupTimingPattern = function() {
          for (var r = 8; r < _moduleCount - 8; r += 1) {
            if (_modules[r][6] != null) {
              continue;
            }
            _modules[r][6] = r % 2 == 0;
          }
          for (var c = 8; c < _moduleCount - 8; c += 1) {
            if (_modules[6][c] != null) {
              continue;
            }
            _modules[6][c] = c % 2 == 0;
          }
        };
        var setupPositionAdjustPattern = function() {
          var pos = QRUtil.getPatternPosition(_typeNumber);
          for (var i = 0; i < pos.length; i += 1) {
            for (var j = 0; j < pos.length; j += 1) {
              var row = pos[i];
              var col = pos[j];
              if (_modules[row][col] != null) {
                continue;
              }
              for (var r = -2; r <= 2; r += 1) {
                for (var c = -2; c <= 2; c += 1) {
                  if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                    _modules[row + r][col + c] = true;
                  } else {
                    _modules[row + r][col + c] = false;
                  }
                }
              }
            }
          }
        };
        var setupTypeNumber = function(test) {
          var bits = QRUtil.getBCHTypeNumber(_typeNumber);
          for (var i = 0; i < 18; i += 1) {
            var mod2 = !test && (bits >> i & 1) == 1;
            _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod2;
          }
          for (var i = 0; i < 18; i += 1) {
            var mod2 = !test && (bits >> i & 1) == 1;
            _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod2;
          }
        };
        var setupTypeInfo = function(test, maskPattern) {
          var data = _errorCorrectionLevel << 3 | maskPattern;
          var bits = QRUtil.getBCHTypeInfo(data);
          for (var i = 0; i < 15; i += 1) {
            var mod2 = !test && (bits >> i & 1) == 1;
            if (i < 6) {
              _modules[i][8] = mod2;
            } else if (i < 8) {
              _modules[i + 1][8] = mod2;
            } else {
              _modules[_moduleCount - 15 + i][8] = mod2;
            }
          }
          for (var i = 0; i < 15; i += 1) {
            var mod2 = !test && (bits >> i & 1) == 1;
            if (i < 8) {
              _modules[8][_moduleCount - i - 1] = mod2;
            } else if (i < 9) {
              _modules[8][15 - i - 1 + 1] = mod2;
            } else {
              _modules[8][15 - i - 1] = mod2;
            }
          }
          _modules[_moduleCount - 8][8] = !test;
        };
        var mapData = function(data, maskPattern) {
          var inc = -1;
          var row = _moduleCount - 1;
          var bitIndex = 7;
          var byteIndex = 0;
          var maskFunc = QRUtil.getMaskFunction(maskPattern);
          for (var col = _moduleCount - 1; col > 0; col -= 2) {
            if (col == 6) col -= 1;
            while (true) {
              for (var c = 0; c < 2; c += 1) {
                if (_modules[row][col - c] == null) {
                  var dark = false;
                  if (byteIndex < data.length) {
                    dark = (data[byteIndex] >>> bitIndex & 1) == 1;
                  }
                  var mask = maskFunc(row, col - c);
                  if (mask) {
                    dark = !dark;
                  }
                  _modules[row][col - c] = dark;
                  bitIndex -= 1;
                  if (bitIndex == -1) {
                    byteIndex += 1;
                    bitIndex = 7;
                  }
                }
              }
              row += inc;
              if (row < 0 || _moduleCount <= row) {
                row -= inc;
                inc = -inc;
                break;
              }
            }
          }
        };
        var createBytes = function(buffer, rsBlocks) {
          var offset = 0;
          var maxDcCount = 0;
          var maxEcCount = 0;
          var dcdata = new Array(rsBlocks.length);
          var ecdata = new Array(rsBlocks.length);
          for (var r = 0; r < rsBlocks.length; r += 1) {
            var dcCount = rsBlocks[r].dataCount;
            var ecCount = rsBlocks[r].totalCount - dcCount;
            maxDcCount = Math.max(maxDcCount, dcCount);
            maxEcCount = Math.max(maxEcCount, ecCount);
            dcdata[r] = new Array(dcCount);
            for (var i = 0; i < dcdata[r].length; i += 1) {
              dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
            }
            offset += dcCount;
            var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
            var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
            var modPoly = rawPoly.mod(rsPoly);
            ecdata[r] = new Array(rsPoly.getLength() - 1);
            for (var i = 0; i < ecdata[r].length; i += 1) {
              var modIndex = i + modPoly.getLength() - ecdata[r].length;
              ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
            }
          }
          var totalCodeCount = 0;
          for (var i = 0; i < rsBlocks.length; i += 1) {
            totalCodeCount += rsBlocks[i].totalCount;
          }
          var data = new Array(totalCodeCount);
          var index = 0;
          for (var i = 0; i < maxDcCount; i += 1) {
            for (var r = 0; r < rsBlocks.length; r += 1) {
              if (i < dcdata[r].length) {
                data[index] = dcdata[r][i];
                index += 1;
              }
            }
          }
          for (var i = 0; i < maxEcCount; i += 1) {
            for (var r = 0; r < rsBlocks.length; r += 1) {
              if (i < ecdata[r].length) {
                data[index] = ecdata[r][i];
                index += 1;
              }
            }
          }
          return data;
        };
        var createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
          var buffer = qrBitBuffer();
          for (var i = 0; i < dataList.length; i += 1) {
            var data = dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
            data.write(buffer);
          }
          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i += 1) {
            totalDataCount += rsBlocks[i].dataCount;
          }
          if (buffer.getLengthInBits() > totalDataCount * 8) {
            throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
          }
          if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
            buffer.put(0, 4);
          }
          while (buffer.getLengthInBits() % 8 != 0) {
            buffer.putBit(false);
          }
          while (true) {
            if (buffer.getLengthInBits() >= totalDataCount * 8) {
              break;
            }
            buffer.put(PAD0, 8);
            if (buffer.getLengthInBits() >= totalDataCount * 8) {
              break;
            }
            buffer.put(PAD1, 8);
          }
          return createBytes(buffer, rsBlocks);
        };
        _this.addData = function(data, mode) {
          mode = mode || "Byte";
          var newData = null;
          switch (mode) {
            case "Numeric":
              newData = qrNumber(data);
              break;
            case "Alphanumeric":
              newData = qrAlphaNum(data);
              break;
            case "Byte":
              newData = qr8BitByte(data);
              break;
            case "Kanji":
              newData = qrKanji(data);
              break;
            default:
              throw "mode:" + mode;
          }
          _dataList.push(newData);
          _dataCache = null;
        };
        _this.isDark = function(row, col) {
          if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
            throw row + "," + col;
          }
          return _modules[row][col];
        };
        _this.getModuleCount = function() {
          return _moduleCount;
        };
        _this.make = function() {
          if (_typeNumber < 1) {
            var typeNumber2 = 1;
            for (; typeNumber2 < 40; typeNumber2++) {
              var rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
              var buffer = qrBitBuffer();
              for (var i = 0; i < _dataList.length; i++) {
                var data = _dataList[i];
                buffer.put(data.getMode(), 4);
                buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
                data.write(buffer);
              }
              var totalDataCount = 0;
              for (var i = 0; i < rsBlocks.length; i++) {
                totalDataCount += rsBlocks[i].dataCount;
              }
              if (buffer.getLengthInBits() <= totalDataCount * 8) {
                break;
              }
            }
            _typeNumber = typeNumber2;
          }
          makeImpl(false, getBestMaskPattern());
        };
        _this.createTableTag = function(cellSize, margin) {
          cellSize = cellSize || 2;
          margin = typeof margin == "undefined" ? cellSize * 4 : margin;
          var qrHtml = "";
          qrHtml += '<table style="';
          qrHtml += " border-width: 0px; border-style: none;";
          qrHtml += " border-collapse: collapse;";
          qrHtml += " padding: 0px; margin: " + margin + "px;";
          qrHtml += '">';
          qrHtml += "<tbody>";
          for (var r = 0; r < _this.getModuleCount(); r += 1) {
            qrHtml += "<tr>";
            for (var c = 0; c < _this.getModuleCount(); c += 1) {
              qrHtml += '<td style="';
              qrHtml += " border-width: 0px; border-style: none;";
              qrHtml += " border-collapse: collapse;";
              qrHtml += " padding: 0px; margin: 0px;";
              qrHtml += " width: " + cellSize + "px;";
              qrHtml += " height: " + cellSize + "px;";
              qrHtml += " background-color: ";
              qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
              qrHtml += ";";
              qrHtml += '"/>';
            }
            qrHtml += "</tr>";
          }
          qrHtml += "</tbody>";
          qrHtml += "</table>";
          return qrHtml;
        };
        _this.createSvgTag = function(cellSize, margin, alt, title) {
          var opts = {};
          if (typeof arguments[0] == "object") {
            opts = arguments[0];
            cellSize = opts.cellSize;
            margin = opts.margin;
            alt = opts.alt;
            title = opts.title;
          }
          cellSize = cellSize || 2;
          margin = typeof margin == "undefined" ? cellSize * 4 : margin;
          alt = typeof alt === "string" ? { text: alt } : alt || {};
          alt.text = alt.text || null;
          alt.id = alt.text ? alt.id || "qrcode-description" : null;
          title = typeof title === "string" ? { text: title } : title || {};
          title.text = title.text || null;
          title.id = title.text ? title.id || "qrcode-title" : null;
          var size = _this.getModuleCount() * cellSize + margin * 2;
          var c, mc, r, mr, qrSvg = "", rect;
          rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
          qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
          qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
          qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
          qrSvg += ' preserveAspectRatio="xMinYMin meet"';
          qrSvg += title.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title.id, alt.id].join(" ").trim()) + '"' : "";
          qrSvg += ">";
          qrSvg += title.text ? '<title id="' + escapeXml(title.id) + '">' + escapeXml(title.text) + "</title>" : "";
          qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
          qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
          qrSvg += '<path d="';
          for (r = 0; r < _this.getModuleCount(); r += 1) {
            mr = r * cellSize + margin;
            for (c = 0; c < _this.getModuleCount(); c += 1) {
              if (_this.isDark(r, c)) {
                mc = c * cellSize + margin;
                qrSvg += "M" + mc + "," + mr + rect;
              }
            }
          }
          qrSvg += '" stroke="transparent" fill="black"/>';
          qrSvg += "</svg>";
          return qrSvg;
        };
        _this.createDataURL = function(cellSize, margin) {
          cellSize = cellSize || 2;
          margin = typeof margin == "undefined" ? cellSize * 4 : margin;
          var size = _this.getModuleCount() * cellSize + margin * 2;
          var min = margin;
          var max = size - margin;
          return createDataURL(size, size, function(x, y) {
            if (min <= x && x < max && min <= y && y < max) {
              var c = Math.floor((x - min) / cellSize);
              var r = Math.floor((y - min) / cellSize);
              return _this.isDark(r, c) ? 0 : 1;
            } else {
              return 1;
            }
          });
        };
        _this.createImgTag = function(cellSize, margin, alt) {
          cellSize = cellSize || 2;
          margin = typeof margin == "undefined" ? cellSize * 4 : margin;
          var size = _this.getModuleCount() * cellSize + margin * 2;
          var img = "";
          img += "<img";
          img += ' src="';
          img += _this.createDataURL(cellSize, margin);
          img += '"';
          img += ' width="';
          img += size;
          img += '"';
          img += ' height="';
          img += size;
          img += '"';
          if (alt) {
            img += ' alt="';
            img += escapeXml(alt);
            img += '"';
          }
          img += "/>";
          return img;
        };
        var escapeXml = function(s) {
          var escaped = "";
          for (var i = 0; i < s.length; i += 1) {
            var c = s.charAt(i);
            switch (c) {
              case "<":
                escaped += "&lt;";
                break;
              case ">":
                escaped += "&gt;";
                break;
              case "&":
                escaped += "&amp;";
                break;
              case '"':
                escaped += "&quot;";
                break;
              default:
                escaped += c;
                break;
            }
          }
          return escaped;
        };
        var _createHalfASCII = function(margin) {
          var cellSize = 1;
          margin = typeof margin == "undefined" ? cellSize * 2 : margin;
          var size = _this.getModuleCount() * cellSize + margin * 2;
          var min = margin;
          var max = size - margin;
          var y, x, r1, r2, p;
          var blocks = {
            "\u2588\u2588": "\u2588",
            "\u2588 ": "\u2580",
            " \u2588": "\u2584",
            "  ": " "
          };
          var blocksLastLineNoMargin = {
            "\u2588\u2588": "\u2580",
            "\u2588 ": "\u2580",
            " \u2588": " ",
            "  ": " "
          };
          var ascii = "";
          for (y = 0; y < size; y += 2) {
            r1 = Math.floor((y - min) / cellSize);
            r2 = Math.floor((y + 1 - min) / cellSize);
            for (x = 0; x < size; x += 1) {
              p = "\u2588";
              if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
                p = " ";
              }
              if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
                p += " ";
              } else {
                p += "\u2588";
              }
              ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
            }
            ascii += "\n";
          }
          if (size % 2 && margin > 0) {
            return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
          }
          return ascii.substring(0, ascii.length - 1);
        };
        _this.createASCII = function(cellSize, margin) {
          cellSize = cellSize || 1;
          if (cellSize < 2) {
            return _createHalfASCII(margin);
          }
          cellSize -= 1;
          margin = typeof margin == "undefined" ? cellSize * 2 : margin;
          var size = _this.getModuleCount() * cellSize + margin * 2;
          var min = margin;
          var max = size - margin;
          var y, x, r, p;
          var white = Array(cellSize + 1).join("\u2588\u2588");
          var black = Array(cellSize + 1).join("  ");
          var ascii = "";
          var line = "";
          for (y = 0; y < size; y += 1) {
            r = Math.floor((y - min) / cellSize);
            line = "";
            for (x = 0; x < size; x += 1) {
              p = 1;
              if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
                p = 0;
              }
              line += p ? white : black;
            }
            for (r = 0; r < cellSize; r += 1) {
              ascii += line + "\n";
            }
          }
          return ascii.substring(0, ascii.length - 1);
        };
        _this.renderTo2dContext = function(context, cellSize) {
          cellSize = cellSize || 2;
          var length2 = _this.getModuleCount();
          for (var row = 0; row < length2; row++) {
            for (var col = 0; col < length2; col++) {
              context.fillStyle = _this.isDark(row, col) ? "black" : "white";
              context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
            }
          }
        };
        return _this;
      };
      qrcode3.stringToBytesFuncs = {
        "default": function(s) {
          var bytes = [];
          for (var i = 0; i < s.length; i += 1) {
            var c = s.charCodeAt(i);
            bytes.push(c & 255);
          }
          return bytes;
        }
      };
      qrcode3.stringToBytes = qrcode3.stringToBytesFuncs["default"];
      qrcode3.createStringToBytes = function(unicodeData, numChars) {
        var unicodeMap = (function() {
          var bin = base64DecodeInputStream(unicodeData);
          var read = function() {
            var b = bin.read();
            if (b == -1) throw "eof";
            return b;
          };
          var count = 0;
          var unicodeMap2 = {};
          while (true) {
            var b0 = bin.read();
            if (b0 == -1) break;
            var b1 = read();
            var b2 = read();
            var b3 = read();
            var k = String.fromCharCode(b0 << 8 | b1);
            var v = b2 << 8 | b3;
            unicodeMap2[k] = v;
            count += 1;
          }
          if (count != numChars) {
            throw count + " != " + numChars;
          }
          return unicodeMap2;
        })();
        var unknownChar = "?".charCodeAt(0);
        return function(s) {
          var bytes = [];
          for (var i = 0; i < s.length; i += 1) {
            var c = s.charCodeAt(i);
            if (c < 128) {
              bytes.push(c);
            } else {
              var b = unicodeMap[s.charAt(i)];
              if (typeof b == "number") {
                if ((b & 255) == b) {
                  bytes.push(b);
                } else {
                  bytes.push(b >>> 8);
                  bytes.push(b & 255);
                }
              } else {
                bytes.push(unknownChar);
              }
            }
          }
          return bytes;
        };
      };
      var QRMode = {
        MODE_NUMBER: 1 << 0,
        MODE_ALPHA_NUM: 1 << 1,
        MODE_8BIT_BYTE: 1 << 2,
        MODE_KANJI: 1 << 3
      };
      var QRErrorCorrectionLevel = {
        L: 1,
        M: 0,
        Q: 3,
        H: 2
      };
      var QRMaskPattern = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };
      var QRUtil = (function() {
        var PATTERN_POSITION_TABLE = [
          [],
          [6, 18],
          [6, 22],
          [6, 26],
          [6, 30],
          [6, 34],
          [6, 22, 38],
          [6, 24, 42],
          [6, 26, 46],
          [6, 28, 50],
          [6, 30, 54],
          [6, 32, 58],
          [6, 34, 62],
          [6, 26, 46, 66],
          [6, 26, 48, 70],
          [6, 26, 50, 74],
          [6, 30, 54, 78],
          [6, 30, 56, 82],
          [6, 30, 58, 86],
          [6, 34, 62, 90],
          [6, 28, 50, 72, 94],
          [6, 26, 50, 74, 98],
          [6, 30, 54, 78, 102],
          [6, 28, 54, 80, 106],
          [6, 32, 58, 84, 110],
          [6, 30, 58, 86, 114],
          [6, 34, 62, 90, 118],
          [6, 26, 50, 74, 98, 122],
          [6, 30, 54, 78, 102, 126],
          [6, 26, 52, 78, 104, 130],
          [6, 30, 56, 82, 108, 134],
          [6, 34, 60, 86, 112, 138],
          [6, 30, 58, 86, 114, 142],
          [6, 34, 62, 90, 118, 146],
          [6, 30, 54, 78, 102, 126, 150],
          [6, 24, 50, 76, 102, 128, 154],
          [6, 28, 54, 80, 106, 132, 158],
          [6, 32, 58, 84, 110, 136, 162],
          [6, 26, 54, 82, 110, 138, 166],
          [6, 30, 58, 86, 114, 142, 170]
        ];
        var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
        var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
        var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
        var _this = {};
        var getBCHDigit = function(data) {
          var digit = 0;
          while (data != 0) {
            digit += 1;
            data >>>= 1;
          }
          return digit;
        };
        _this.getBCHTypeInfo = function(data) {
          var d = data << 10;
          while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
            d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
          }
          return (data << 10 | d) ^ G15_MASK;
        };
        _this.getBCHTypeNumber = function(data) {
          var d = data << 12;
          while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
            d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
          }
          return data << 12 | d;
        };
        _this.getPatternPosition = function(typeNumber) {
          return PATTERN_POSITION_TABLE[typeNumber - 1];
        };
        _this.getMaskFunction = function(maskPattern) {
          switch (maskPattern) {
            case QRMaskPattern.PATTERN000:
              return function(i, j) {
                return (i + j) % 2 == 0;
              };
            case QRMaskPattern.PATTERN001:
              return function(i, j) {
                return i % 2 == 0;
              };
            case QRMaskPattern.PATTERN010:
              return function(i, j) {
                return j % 3 == 0;
              };
            case QRMaskPattern.PATTERN011:
              return function(i, j) {
                return (i + j) % 3 == 0;
              };
            case QRMaskPattern.PATTERN100:
              return function(i, j) {
                return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
              };
            case QRMaskPattern.PATTERN101:
              return function(i, j) {
                return i * j % 2 + i * j % 3 == 0;
              };
            case QRMaskPattern.PATTERN110:
              return function(i, j) {
                return (i * j % 2 + i * j % 3) % 2 == 0;
              };
            case QRMaskPattern.PATTERN111:
              return function(i, j) {
                return (i * j % 3 + (i + j) % 2) % 2 == 0;
              };
            default:
              throw "bad maskPattern:" + maskPattern;
          }
        };
        _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
          var a = qrPolynomial([1], 0);
          for (var i = 0; i < errorCorrectLength; i += 1) {
            a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
          }
          return a;
        };
        _this.getLengthInBits = function(mode, type) {
          if (1 <= type && type < 10) {
            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 10;
              case QRMode.MODE_ALPHA_NUM:
                return 9;
              case QRMode.MODE_8BIT_BYTE:
                return 8;
              case QRMode.MODE_KANJI:
                return 8;
              default:
                throw "mode:" + mode;
            }
          } else if (type < 27) {
            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 12;
              case QRMode.MODE_ALPHA_NUM:
                return 11;
              case QRMode.MODE_8BIT_BYTE:
                return 16;
              case QRMode.MODE_KANJI:
                return 10;
              default:
                throw "mode:" + mode;
            }
          } else if (type < 41) {
            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 14;
              case QRMode.MODE_ALPHA_NUM:
                return 13;
              case QRMode.MODE_8BIT_BYTE:
                return 16;
              case QRMode.MODE_KANJI:
                return 12;
              default:
                throw "mode:" + mode;
            }
          } else {
            throw "type:" + type;
          }
        };
        _this.getLostPoint = function(qrcode4) {
          var moduleCount = qrcode4.getModuleCount();
          var lostPoint = 0;
          for (var row = 0; row < moduleCount; row += 1) {
            for (var col = 0; col < moduleCount; col += 1) {
              var sameCount = 0;
              var dark = qrcode4.isDark(row, col);
              for (var r = -1; r <= 1; r += 1) {
                if (row + r < 0 || moduleCount <= row + r) {
                  continue;
                }
                for (var c = -1; c <= 1; c += 1) {
                  if (col + c < 0 || moduleCount <= col + c) {
                    continue;
                  }
                  if (r == 0 && c == 0) {
                    continue;
                  }
                  if (dark == qrcode4.isDark(row + r, col + c)) {
                    sameCount += 1;
                  }
                }
              }
              if (sameCount > 5) {
                lostPoint += 3 + sameCount - 5;
              }
            }
          }
          ;
          for (var row = 0; row < moduleCount - 1; row += 1) {
            for (var col = 0; col < moduleCount - 1; col += 1) {
              var count = 0;
              if (qrcode4.isDark(row, col)) count += 1;
              if (qrcode4.isDark(row + 1, col)) count += 1;
              if (qrcode4.isDark(row, col + 1)) count += 1;
              if (qrcode4.isDark(row + 1, col + 1)) count += 1;
              if (count == 0 || count == 4) {
                lostPoint += 3;
              }
            }
          }
          for (var row = 0; row < moduleCount; row += 1) {
            for (var col = 0; col < moduleCount - 6; col += 1) {
              if (qrcode4.isDark(row, col) && !qrcode4.isDark(row, col + 1) && qrcode4.isDark(row, col + 2) && qrcode4.isDark(row, col + 3) && qrcode4.isDark(row, col + 4) && !qrcode4.isDark(row, col + 5) && qrcode4.isDark(row, col + 6)) {
                lostPoint += 40;
              }
            }
          }
          for (var col = 0; col < moduleCount; col += 1) {
            for (var row = 0; row < moduleCount - 6; row += 1) {
              if (qrcode4.isDark(row, col) && !qrcode4.isDark(row + 1, col) && qrcode4.isDark(row + 2, col) && qrcode4.isDark(row + 3, col) && qrcode4.isDark(row + 4, col) && !qrcode4.isDark(row + 5, col) && qrcode4.isDark(row + 6, col)) {
                lostPoint += 40;
              }
            }
          }
          var darkCount = 0;
          for (var col = 0; col < moduleCount; col += 1) {
            for (var row = 0; row < moduleCount; row += 1) {
              if (qrcode4.isDark(row, col)) {
                darkCount += 1;
              }
            }
          }
          var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
          lostPoint += ratio * 10;
          return lostPoint;
        };
        return _this;
      })();
      var QRMath = (function() {
        var EXP_TABLE = new Array(256);
        var LOG_TABLE = new Array(256);
        for (var i = 0; i < 8; i += 1) {
          EXP_TABLE[i] = 1 << i;
        }
        for (var i = 8; i < 256; i += 1) {
          EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
        }
        for (var i = 0; i < 255; i += 1) {
          LOG_TABLE[EXP_TABLE[i]] = i;
        }
        var _this = {};
        _this.glog = function(n) {
          if (n < 1) {
            throw "glog(" + n + ")";
          }
          return LOG_TABLE[n];
        };
        _this.gexp = function(n) {
          while (n < 0) {
            n += 255;
          }
          while (n >= 256) {
            n -= 255;
          }
          return EXP_TABLE[n];
        };
        return _this;
      })();
      function qrPolynomial(num, shift) {
        if (typeof num.length == "undefined") {
          throw num.length + "/" + shift;
        }
        var _num = (function() {
          var offset = 0;
          while (offset < num.length && num[offset] == 0) {
            offset += 1;
          }
          var _num2 = new Array(num.length - offset + shift);
          for (var i = 0; i < num.length - offset; i += 1) {
            _num2[i] = num[i + offset];
          }
          return _num2;
        })();
        var _this = {};
        _this.getAt = function(index) {
          return _num[index];
        };
        _this.getLength = function() {
          return _num.length;
        };
        _this.multiply = function(e) {
          var num2 = new Array(_this.getLength() + e.getLength() - 1);
          for (var i = 0; i < _this.getLength(); i += 1) {
            for (var j = 0; j < e.getLength(); j += 1) {
              num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
            }
          }
          return qrPolynomial(num2, 0);
        };
        _this.mod = function(e) {
          if (_this.getLength() - e.getLength() < 0) {
            return _this;
          }
          var ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
          var num2 = new Array(_this.getLength());
          for (var i = 0; i < _this.getLength(); i += 1) {
            num2[i] = _this.getAt(i);
          }
          for (var i = 0; i < e.getLength(); i += 1) {
            num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
          }
          return qrPolynomial(num2, 0).mod(e);
        };
        return _this;
      }
      ;
      var QRRSBlock = (function() {
        var RS_BLOCK_TABLE = [
          // L
          // M
          // Q
          // H
          // 1
          [1, 26, 19],
          [1, 26, 16],
          [1, 26, 13],
          [1, 26, 9],
          // 2
          [1, 44, 34],
          [1, 44, 28],
          [1, 44, 22],
          [1, 44, 16],
          // 3
          [1, 70, 55],
          [1, 70, 44],
          [2, 35, 17],
          [2, 35, 13],
          // 4
          [1, 100, 80],
          [2, 50, 32],
          [2, 50, 24],
          [4, 25, 9],
          // 5
          [1, 134, 108],
          [2, 67, 43],
          [2, 33, 15, 2, 34, 16],
          [2, 33, 11, 2, 34, 12],
          // 6
          [2, 86, 68],
          [4, 43, 27],
          [4, 43, 19],
          [4, 43, 15],
          // 7
          [2, 98, 78],
          [4, 49, 31],
          [2, 32, 14, 4, 33, 15],
          [4, 39, 13, 1, 40, 14],
          // 8
          [2, 121, 97],
          [2, 60, 38, 2, 61, 39],
          [4, 40, 18, 2, 41, 19],
          [4, 40, 14, 2, 41, 15],
          // 9
          [2, 146, 116],
          [3, 58, 36, 2, 59, 37],
          [4, 36, 16, 4, 37, 17],
          [4, 36, 12, 4, 37, 13],
          // 10
          [2, 86, 68, 2, 87, 69],
          [4, 69, 43, 1, 70, 44],
          [6, 43, 19, 2, 44, 20],
          [6, 43, 15, 2, 44, 16],
          // 11
          [4, 101, 81],
          [1, 80, 50, 4, 81, 51],
          [4, 50, 22, 4, 51, 23],
          [3, 36, 12, 8, 37, 13],
          // 12
          [2, 116, 92, 2, 117, 93],
          [6, 58, 36, 2, 59, 37],
          [4, 46, 20, 6, 47, 21],
          [7, 42, 14, 4, 43, 15],
          // 13
          [4, 133, 107],
          [8, 59, 37, 1, 60, 38],
          [8, 44, 20, 4, 45, 21],
          [12, 33, 11, 4, 34, 12],
          // 14
          [3, 145, 115, 1, 146, 116],
          [4, 64, 40, 5, 65, 41],
          [11, 36, 16, 5, 37, 17],
          [11, 36, 12, 5, 37, 13],
          // 15
          [5, 109, 87, 1, 110, 88],
          [5, 65, 41, 5, 66, 42],
          [5, 54, 24, 7, 55, 25],
          [11, 36, 12, 7, 37, 13],
          // 16
          [5, 122, 98, 1, 123, 99],
          [7, 73, 45, 3, 74, 46],
          [15, 43, 19, 2, 44, 20],
          [3, 45, 15, 13, 46, 16],
          // 17
          [1, 135, 107, 5, 136, 108],
          [10, 74, 46, 1, 75, 47],
          [1, 50, 22, 15, 51, 23],
          [2, 42, 14, 17, 43, 15],
          // 18
          [5, 150, 120, 1, 151, 121],
          [9, 69, 43, 4, 70, 44],
          [17, 50, 22, 1, 51, 23],
          [2, 42, 14, 19, 43, 15],
          // 19
          [3, 141, 113, 4, 142, 114],
          [3, 70, 44, 11, 71, 45],
          [17, 47, 21, 4, 48, 22],
          [9, 39, 13, 16, 40, 14],
          // 20
          [3, 135, 107, 5, 136, 108],
          [3, 67, 41, 13, 68, 42],
          [15, 54, 24, 5, 55, 25],
          [15, 43, 15, 10, 44, 16],
          // 21
          [4, 144, 116, 4, 145, 117],
          [17, 68, 42],
          [17, 50, 22, 6, 51, 23],
          [19, 46, 16, 6, 47, 17],
          // 22
          [2, 139, 111, 7, 140, 112],
          [17, 74, 46],
          [7, 54, 24, 16, 55, 25],
          [34, 37, 13],
          // 23
          [4, 151, 121, 5, 152, 122],
          [4, 75, 47, 14, 76, 48],
          [11, 54, 24, 14, 55, 25],
          [16, 45, 15, 14, 46, 16],
          // 24
          [6, 147, 117, 4, 148, 118],
          [6, 73, 45, 14, 74, 46],
          [11, 54, 24, 16, 55, 25],
          [30, 46, 16, 2, 47, 17],
          // 25
          [8, 132, 106, 4, 133, 107],
          [8, 75, 47, 13, 76, 48],
          [7, 54, 24, 22, 55, 25],
          [22, 45, 15, 13, 46, 16],
          // 26
          [10, 142, 114, 2, 143, 115],
          [19, 74, 46, 4, 75, 47],
          [28, 50, 22, 6, 51, 23],
          [33, 46, 16, 4, 47, 17],
          // 27
          [8, 152, 122, 4, 153, 123],
          [22, 73, 45, 3, 74, 46],
          [8, 53, 23, 26, 54, 24],
          [12, 45, 15, 28, 46, 16],
          // 28
          [3, 147, 117, 10, 148, 118],
          [3, 73, 45, 23, 74, 46],
          [4, 54, 24, 31, 55, 25],
          [11, 45, 15, 31, 46, 16],
          // 29
          [7, 146, 116, 7, 147, 117],
          [21, 73, 45, 7, 74, 46],
          [1, 53, 23, 37, 54, 24],
          [19, 45, 15, 26, 46, 16],
          // 30
          [5, 145, 115, 10, 146, 116],
          [19, 75, 47, 10, 76, 48],
          [15, 54, 24, 25, 55, 25],
          [23, 45, 15, 25, 46, 16],
          // 31
          [13, 145, 115, 3, 146, 116],
          [2, 74, 46, 29, 75, 47],
          [42, 54, 24, 1, 55, 25],
          [23, 45, 15, 28, 46, 16],
          // 32
          [17, 145, 115],
          [10, 74, 46, 23, 75, 47],
          [10, 54, 24, 35, 55, 25],
          [19, 45, 15, 35, 46, 16],
          // 33
          [17, 145, 115, 1, 146, 116],
          [14, 74, 46, 21, 75, 47],
          [29, 54, 24, 19, 55, 25],
          [11, 45, 15, 46, 46, 16],
          // 34
          [13, 145, 115, 6, 146, 116],
          [14, 74, 46, 23, 75, 47],
          [44, 54, 24, 7, 55, 25],
          [59, 46, 16, 1, 47, 17],
          // 35
          [12, 151, 121, 7, 152, 122],
          [12, 75, 47, 26, 76, 48],
          [39, 54, 24, 14, 55, 25],
          [22, 45, 15, 41, 46, 16],
          // 36
          [6, 151, 121, 14, 152, 122],
          [6, 75, 47, 34, 76, 48],
          [46, 54, 24, 10, 55, 25],
          [2, 45, 15, 64, 46, 16],
          // 37
          [17, 152, 122, 4, 153, 123],
          [29, 74, 46, 14, 75, 47],
          [49, 54, 24, 10, 55, 25],
          [24, 45, 15, 46, 46, 16],
          // 38
          [4, 152, 122, 18, 153, 123],
          [13, 74, 46, 32, 75, 47],
          [48, 54, 24, 14, 55, 25],
          [42, 45, 15, 32, 46, 16],
          // 39
          [20, 147, 117, 4, 148, 118],
          [40, 75, 47, 7, 76, 48],
          [43, 54, 24, 22, 55, 25],
          [10, 45, 15, 67, 46, 16],
          // 40
          [19, 148, 118, 6, 149, 119],
          [18, 75, 47, 31, 76, 48],
          [34, 54, 24, 34, 55, 25],
          [20, 45, 15, 61, 46, 16]
        ];
        var qrRSBlock = function(totalCount, dataCount) {
          var _this2 = {};
          _this2.totalCount = totalCount;
          _this2.dataCount = dataCount;
          return _this2;
        };
        var _this = {};
        var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
          switch (errorCorrectionLevel) {
            case QRErrorCorrectionLevel.L:
              return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
            case QRErrorCorrectionLevel.M:
              return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
            case QRErrorCorrectionLevel.Q:
              return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
            case QRErrorCorrectionLevel.H:
              return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
            default:
              return void 0;
          }
        };
        _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
          var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
          if (typeof rsBlock == "undefined") {
            throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
          }
          var length2 = rsBlock.length / 3;
          var list = [];
          for (var i = 0; i < length2; i += 1) {
            var count = rsBlock[i * 3 + 0];
            var totalCount = rsBlock[i * 3 + 1];
            var dataCount = rsBlock[i * 3 + 2];
            for (var j = 0; j < count; j += 1) {
              list.push(qrRSBlock(totalCount, dataCount));
            }
          }
          return list;
        };
        return _this;
      })();
      var qrBitBuffer = function() {
        var _buffer = [];
        var _length = 0;
        var _this = {};
        _this.getBuffer = function() {
          return _buffer;
        };
        _this.getAt = function(index) {
          var bufIndex = Math.floor(index / 8);
          return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
        };
        _this.put = function(num, length2) {
          for (var i = 0; i < length2; i += 1) {
            _this.putBit((num >>> length2 - i - 1 & 1) == 1);
          }
        };
        _this.getLengthInBits = function() {
          return _length;
        };
        _this.putBit = function(bit) {
          var bufIndex = Math.floor(_length / 8);
          if (_buffer.length <= bufIndex) {
            _buffer.push(0);
          }
          if (bit) {
            _buffer[bufIndex] |= 128 >>> _length % 8;
          }
          _length += 1;
        };
        return _this;
      };
      var qrNumber = function(data) {
        var _mode = QRMode.MODE_NUMBER;
        var _data = data;
        var _this = {};
        _this.getMode = function() {
          return _mode;
        };
        _this.getLength = function(buffer) {
          return _data.length;
        };
        _this.write = function(buffer) {
          var data2 = _data;
          var i = 0;
          while (i + 2 < data2.length) {
            buffer.put(strToNum(data2.substring(i, i + 3)), 10);
            i += 3;
          }
          if (i < data2.length) {
            if (data2.length - i == 1) {
              buffer.put(strToNum(data2.substring(i, i + 1)), 4);
            } else if (data2.length - i == 2) {
              buffer.put(strToNum(data2.substring(i, i + 2)), 7);
            }
          }
        };
        var strToNum = function(s) {
          var num = 0;
          for (var i = 0; i < s.length; i += 1) {
            num = num * 10 + chatToNum(s.charAt(i));
          }
          return num;
        };
        var chatToNum = function(c) {
          if ("0" <= c && c <= "9") {
            return c.charCodeAt(0) - "0".charCodeAt(0);
          }
          throw "illegal char :" + c;
        };
        return _this;
      };
      var qrAlphaNum = function(data) {
        var _mode = QRMode.MODE_ALPHA_NUM;
        var _data = data;
        var _this = {};
        _this.getMode = function() {
          return _mode;
        };
        _this.getLength = function(buffer) {
          return _data.length;
        };
        _this.write = function(buffer) {
          var s = _data;
          var i = 0;
          while (i + 1 < s.length) {
            buffer.put(
              getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
              11
            );
            i += 2;
          }
          if (i < s.length) {
            buffer.put(getCode(s.charAt(i)), 6);
          }
        };
        var getCode = function(c) {
          if ("0" <= c && c <= "9") {
            return c.charCodeAt(0) - "0".charCodeAt(0);
          } else if ("A" <= c && c <= "Z") {
            return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
          } else {
            switch (c) {
              case " ":
                return 36;
              case "$":
                return 37;
              case "%":
                return 38;
              case "*":
                return 39;
              case "+":
                return 40;
              case "-":
                return 41;
              case ".":
                return 42;
              case "/":
                return 43;
              case ":":
                return 44;
              default:
                throw "illegal char :" + c;
            }
          }
        };
        return _this;
      };
      var qr8BitByte = function(data) {
        var _mode = QRMode.MODE_8BIT_BYTE;
        var _data = data;
        var _bytes = qrcode3.stringToBytes(data);
        var _this = {};
        _this.getMode = function() {
          return _mode;
        };
        _this.getLength = function(buffer) {
          return _bytes.length;
        };
        _this.write = function(buffer) {
          for (var i = 0; i < _bytes.length; i += 1) {
            buffer.put(_bytes[i], 8);
          }
        };
        return _this;
      };
      var qrKanji = function(data) {
        var _mode = QRMode.MODE_KANJI;
        var _data = data;
        var stringToBytes = qrcode3.stringToBytesFuncs["SJIS"];
        if (!stringToBytes) {
          throw "sjis not supported.";
        }
        !(function(c, code) {
          var test = stringToBytes(c);
          if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
            throw "sjis not supported.";
          }
        })("\u53CB", 38726);
        var _bytes = stringToBytes(data);
        var _this = {};
        _this.getMode = function() {
          return _mode;
        };
        _this.getLength = function(buffer) {
          return ~~(_bytes.length / 2);
        };
        _this.write = function(buffer) {
          var data2 = _bytes;
          var i = 0;
          while (i + 1 < data2.length) {
            var c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
            if (33088 <= c && c <= 40956) {
              c -= 33088;
            } else if (57408 <= c && c <= 60351) {
              c -= 49472;
            } else {
              throw "illegal char at " + (i + 1) + "/" + c;
            }
            c = (c >>> 8 & 255) * 192 + (c & 255);
            buffer.put(c, 13);
            i += 2;
          }
          if (i < data2.length) {
            throw "illegal char at " + (i + 1);
          }
        };
        return _this;
      };
      var byteArrayOutputStream = function() {
        var _bytes = [];
        var _this = {};
        _this.writeByte = function(b) {
          _bytes.push(b & 255);
        };
        _this.writeShort = function(i) {
          _this.writeByte(i);
          _this.writeByte(i >>> 8);
        };
        _this.writeBytes = function(b, off, len) {
          off = off || 0;
          len = len || b.length;
          for (var i = 0; i < len; i += 1) {
            _this.writeByte(b[i + off]);
          }
        };
        _this.writeString = function(s) {
          for (var i = 0; i < s.length; i += 1) {
            _this.writeByte(s.charCodeAt(i));
          }
        };
        _this.toByteArray = function() {
          return _bytes;
        };
        _this.toString = function() {
          var s = "";
          s += "[";
          for (var i = 0; i < _bytes.length; i += 1) {
            if (i > 0) {
              s += ",";
            }
            s += _bytes[i];
          }
          s += "]";
          return s;
        };
        return _this;
      };
      var base64EncodeOutputStream = function() {
        var _buffer = 0;
        var _buflen = 0;
        var _length = 0;
        var _base64 = "";
        var _this = {};
        var writeEncoded = function(b) {
          _base64 += String.fromCharCode(encode(b & 63));
        };
        var encode = function(n) {
          if (n < 0) {
          } else if (n < 26) {
            return 65 + n;
          } else if (n < 52) {
            return 97 + (n - 26);
          } else if (n < 62) {
            return 48 + (n - 52);
          } else if (n == 62) {
            return 43;
          } else if (n == 63) {
            return 47;
          }
          throw "n:" + n;
        };
        _this.writeByte = function(n) {
          _buffer = _buffer << 8 | n & 255;
          _buflen += 8;
          _length += 1;
          while (_buflen >= 6) {
            writeEncoded(_buffer >>> _buflen - 6);
            _buflen -= 6;
          }
        };
        _this.flush = function() {
          if (_buflen > 0) {
            writeEncoded(_buffer << 6 - _buflen);
            _buffer = 0;
            _buflen = 0;
          }
          if (_length % 3 != 0) {
            var padlen = 3 - _length % 3;
            for (var i = 0; i < padlen; i += 1) {
              _base64 += "=";
            }
          }
        };
        _this.toString = function() {
          return _base64;
        };
        return _this;
      };
      var base64DecodeInputStream = function(str) {
        var _str = str;
        var _pos = 0;
        var _buffer = 0;
        var _buflen = 0;
        var _this = {};
        _this.read = function() {
          while (_buflen < 8) {
            if (_pos >= _str.length) {
              if (_buflen == 0) {
                return -1;
              }
              throw "unexpected end of file./" + _buflen;
            }
            var c = _str.charAt(_pos);
            _pos += 1;
            if (c == "=") {
              _buflen = 0;
              return -1;
            } else if (c.match(/^\s$/)) {
              continue;
            }
            _buffer = _buffer << 6 | decode(c.charCodeAt(0));
            _buflen += 6;
          }
          var n = _buffer >>> _buflen - 8 & 255;
          _buflen -= 8;
          return n;
        };
        var decode = function(c) {
          if (65 <= c && c <= 90) {
            return c - 65;
          } else if (97 <= c && c <= 122) {
            return c - 97 + 26;
          } else if (48 <= c && c <= 57) {
            return c - 48 + 52;
          } else if (c == 43) {
            return 62;
          } else if (c == 47) {
            return 63;
          } else {
            throw "c:" + c;
          }
        };
        return _this;
      };
      var gifImage = function(width, height) {
        var _width = width;
        var _height = height;
        var _data = new Array(width * height);
        var _this = {};
        _this.setPixel = function(x, y, pixel) {
          _data[y * _width + x] = pixel;
        };
        _this.write = function(out) {
          out.writeString("GIF87a");
          out.writeShort(_width);
          out.writeShort(_height);
          out.writeByte(128);
          out.writeByte(0);
          out.writeByte(0);
          out.writeByte(0);
          out.writeByte(0);
          out.writeByte(0);
          out.writeByte(255);
          out.writeByte(255);
          out.writeByte(255);
          out.writeString(",");
          out.writeShort(0);
          out.writeShort(0);
          out.writeShort(_width);
          out.writeShort(_height);
          out.writeByte(0);
          var lzwMinCodeSize = 2;
          var raster = getLZWRaster(lzwMinCodeSize);
          out.writeByte(lzwMinCodeSize);
          var offset = 0;
          while (raster.length - offset > 255) {
            out.writeByte(255);
            out.writeBytes(raster, offset, 255);
            offset += 255;
          }
          out.writeByte(raster.length - offset);
          out.writeBytes(raster, offset, raster.length - offset);
          out.writeByte(0);
          out.writeString(";");
        };
        var bitOutputStream = function(out) {
          var _out = out;
          var _bitLength = 0;
          var _bitBuffer = 0;
          var _this2 = {};
          _this2.write = function(data, length2) {
            if (data >>> length2 != 0) {
              throw "length over";
            }
            while (_bitLength + length2 >= 8) {
              _out.writeByte(255 & (data << _bitLength | _bitBuffer));
              length2 -= 8 - _bitLength;
              data >>>= 8 - _bitLength;
              _bitBuffer = 0;
              _bitLength = 0;
            }
            _bitBuffer = data << _bitLength | _bitBuffer;
            _bitLength = _bitLength + length2;
          };
          _this2.flush = function() {
            if (_bitLength > 0) {
              _out.writeByte(_bitBuffer);
            }
          };
          return _this2;
        };
        var getLZWRaster = function(lzwMinCodeSize) {
          var clearCode = 1 << lzwMinCodeSize;
          var endCode = (1 << lzwMinCodeSize) + 1;
          var bitLength = lzwMinCodeSize + 1;
          var table = lzwTable();
          for (var i = 0; i < clearCode; i += 1) {
            table.add(String.fromCharCode(i));
          }
          table.add(String.fromCharCode(clearCode));
          table.add(String.fromCharCode(endCode));
          var byteOut = byteArrayOutputStream();
          var bitOut = bitOutputStream(byteOut);
          bitOut.write(clearCode, bitLength);
          var dataIndex = 0;
          var s = String.fromCharCode(_data[dataIndex]);
          dataIndex += 1;
          while (dataIndex < _data.length) {
            var c = String.fromCharCode(_data[dataIndex]);
            dataIndex += 1;
            if (table.contains(s + c)) {
              s = s + c;
            } else {
              bitOut.write(table.indexOf(s), bitLength);
              if (table.size() < 4095) {
                if (table.size() == 1 << bitLength) {
                  bitLength += 1;
                }
                table.add(s + c);
              }
              s = c;
            }
          }
          bitOut.write(table.indexOf(s), bitLength);
          bitOut.write(endCode, bitLength);
          bitOut.flush();
          return byteOut.toByteArray();
        };
        var lzwTable = function() {
          var _map = {};
          var _size = 0;
          var _this2 = {};
          _this2.add = function(key) {
            if (_this2.contains(key)) {
              throw "dup key:" + key;
            }
            _map[key] = _size;
            _size += 1;
          };
          _this2.size = function() {
            return _size;
          };
          _this2.indexOf = function(key) {
            return _map[key];
          };
          _this2.contains = function(key) {
            return typeof _map[key] != "undefined";
          };
          return _this2;
        };
        return _this;
      };
      var createDataURL = function(width, height, getPixel) {
        var gif = gifImage(width, height);
        for (var y = 0; y < height; y += 1) {
          for (var x = 0; x < width; x += 1) {
            gif.setPixel(x, y, getPixel(x, y));
          }
        }
        var b = byteArrayOutputStream();
        gif.write(b);
        var base64 = base64EncodeOutputStream();
        var bytes = b.toByteArray();
        for (var i = 0; i < bytes.length; i += 1) {
          base64.writeByte(bytes[i]);
        }
        base64.flush();
        return "data:image/gif;base64," + base64;
      };
      return qrcode3;
    })();
    !(function() {
      qrcode2.stringToBytesFuncs["UTF-8"] = function(s) {
        function toUTF8Array(str) {
          var utf8 = [];
          for (var i = 0; i < str.length; i++) {
            var charcode = str.charCodeAt(i);
            if (charcode < 128) utf8.push(charcode);
            else if (charcode < 2048) {
              utf8.push(
                192 | charcode >> 6,
                128 | charcode & 63
              );
            } else if (charcode < 55296 || charcode >= 57344) {
              utf8.push(
                224 | charcode >> 12,
                128 | charcode >> 6 & 63,
                128 | charcode & 63
              );
            } else {
              i++;
              charcode = 65536 + ((charcode & 1023) << 10 | str.charCodeAt(i) & 1023);
              utf8.push(
                240 | charcode >> 18,
                128 | charcode >> 12 & 63,
                128 | charcode >> 6 & 63,
                128 | charcode & 63
              );
            }
          }
          return utf8;
        }
        return toUTF8Array(s);
      };
    })();
    (function(factory) {
      if (typeof define === "function" && define.amd) {
        define([], factory);
      } else if (typeof exports === "object") {
        module.exports = factory();
      }
    })(function() {
      return qrcode2;
    });
  }
});

// node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { websocketMask, websocketUnmask } = __require("http");
    var {
      types: { isAnyArrayBuffer }
    } = __require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length2) {
      for (let i = 0; i < length2; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module.exports.mask = function(source, mask, output, offset, length2) {
        if (length2 < 24) _mask(source, mask, output, offset, length2);
        else websocketMask(source, mask, output, offset, length2);
      };
      module.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length2) {
          if (length2 < 48) _mask(source, mask, output, offset, length2);
          else bufferUtil.mask(source, mask, output, offset, length2);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib2 = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib2.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib2.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib2.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length2 = Buffer.byteLength(data);
          if (length2 > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length2);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net2 = __require("net");
    var querystring = __require("querystring");
    var tls = __require("tls");
    var { randomBytes, createHash } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info2) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info2.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net2.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net2.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length2 = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length2;
        else websocket._bufferedAmount += length2;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish2() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server2 = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server2.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info2 = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info2, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info2)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server2, map) {
      for (const event of Object.keys(map)) server2.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server2.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server2) {
      server2._state = CLOSED;
      server2.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server2, req, socket, code, message, headers) {
      if (server2.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server2.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// src/server/main.js
var import_qrcode_generator = __toESM(require_qrcode(), 1);
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

// src/shared/const.js
var MAX_PLAYERS = 10;
var HALF = 6.5;
var STEP = 1 / 60;
var SEND_HZ = 30;
var COLORS = ["#ff6b5e", "#5bc0f8", "#ffd84d", "#5fe3a1", "#b79cff", "#ff9f45", "#ff8ac9", "#f4f1e8", "#2fd3c9", "#c5ec4b"];
var LAPS = [1, 3, 5, 10];
var GRIDS = [0, 4, 6, 8, 10];
var PACES = { easy: 0.77, quick: 0.87, fierce: 0.965 };
var TIMES = ["day", "sunset", "overcast", "dusk", "rain"];
var ENVS = ["country", "town", "forest", "coast", "hills"];
var F_BRAKE = 1;
var F_SLIDE = 2;
var F_OFF = 4;
var F_SAFE = 8;
var F_LOCK = 16;
var F_BOOST = 32;
var F_AUTO = 128;

// src/shared/sim.js
var VMAX = 88;
var LAT_A = 19.5;
var LAT_B = 47e-4;
var BRAKE_A = 20;
var BRAKE_B = 45e-4;
var POWER = 900;
var DRAG = POWER / VMAX ** 3;
var THRUST = 14.5;
var SUB = 3;
var AF = 1.67;
var AR = 1.43;
var KZ = 2.1;
var PF = 0.105;
var PR = 0.085;
var HL = 2.62;
var HW = 0.97;
var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
var smooth = (x) => {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
};
var AID = 0.8;
var WET = 0.88;
var grab = (x) => {
  const a = Math.abs(x), g = a < 1 ? a * (1.5 - 0.5 * a * a) : Math.max(0.8, 1 - 0.055 * (a - 1));
  return x < 0 ? -g : g;
};
function newCar(id) {
  return { id, x: 0, z: 0, y: 0, yaw: 0, vx: 0, vz: 0, r: 0, steer: 0, gas: 0, brk: 0, i: 0, f: 0, d: 0, slope: 0, speed: 0, flags: 0, hit: 0, prog: 0, pi: 0, ers: 0.8, pen: 0, slot: 0, safe: 0, mu: 1, ax: 0, sr: 0, latG: 0, lonG: 0 };
}
function locate(t, c, wide) {
  const n = t.n;
  let bi = 0, bf = 0, bd = 1e12;
  const from = wide ? 0 : c.i - 7, to = wide ? n - 1 : c.i + 7;
  for (let k = from; k <= to; k++) {
    const i = (k + n) % n, j2 = (i + 1) % n, ax = t.x[i], az = t.z[i], ex = t.x[j2] - ax, ez = t.z[j2] - az;
    const f = clamp(((c.x - ax) * ex + (c.z - az) * ez) / (ex * ex + ez * ez || 1), 0, 1);
    const dx = c.x - ax - ex * f, dz = c.z - az - ez * f, d = dx * dx + dz * dz;
    if (d < bd) {
      bd = d;
      bi = i;
      bf = f;
    }
  }
  const j = (bi + 1) % n;
  let tx = t.tx[bi] * (1 - bf) + t.tx[j] * bf, tz = t.tz[bi] * (1 - bf) + t.tz[j] * bf;
  const l = Math.hypot(tx, tz) || 1;
  tx /= l;
  tz /= l;
  const ox = c.x - (t.x[bi] + (t.x[j] - t.x[bi]) * bf), oz = c.z - (t.z[bi] + (t.z[j] - t.z[bi]) * bf);
  c.i = bi;
  c.f = bf;
  c.cx = tx;
  c.cz = tz;
  c.d = -ox * tz + oz * tx;
  c.y = t.h[bi] + (t.h[j] - t.h[bi]) * bf;
  c.slope = (t.h[j] - t.h[bi]) / t.ds;
  c.dist = Math.sqrt(bd);
}
function advance(t, c) {
  const p = (c.i + c.f) * t.ds;
  let d = p - c.pi;
  const L = t.len;
  if (d > L / 2) d -= L;
  if (d < -L / 2) d += L;
  const before = Math.floor(c.prog / L);
  c.pi = p;
  c.prog += d;
  return Math.floor(c.prog / L) > before && c.prog >= L ? 1 : 0;
}
function placeOnGrid(t, c, slot) {
  const back = 9 + slot * 8, n = t.n, i = (Math.round(-back / t.ds) % n + n) % n, side = slot % 2 ? 2.6 : -2.6;
  c.x = t.x[i] - t.tz[i] * side;
  c.z = t.z[i] + t.tx[i] * side;
  c.yaw = Math.atan2(t.tx[i], t.tz[i]);
  c.vx = c.vz = c.r = c.steer = c.gas = c.brk = c.ax = c.sr = c.speed = c.hit = 0;
  c.i = i;
  locate(t, c);
  c.pi = (c.i + c.f) * t.ds;
  c.prog = c.pi - t.len;
  c.slot = slot;
}
function recover(t, c) {
  const i = c.i;
  c.x = t.x[i];
  c.z = t.z[i];
  c.yaw = Math.atan2(t.tx[i], t.tz[i]);
  c.vx = t.tx[i] * 8;
  c.vz = t.tz[i] * 8;
  c.r = c.sr = 0;
  c.safe = 2.5;
  locate(t, c);
}
var inGravel = (t, c) => t.gk[c.i] > 0.5 && c.d * t.gs[c.i] > t.w[c.i] + 3;
function stepCar(t, c, inp, dt, tow = 0) {
  if (c.safe > 0) c.safe -= dt;
  const off = Math.abs(c.d) > t.w[c.i] + 0.5, sand = off && inGravel(t, c), grip = (c.mu = c.wet ? WET : 1) * (sand ? 0.52 : off ? 0.64 : 1), h = dt / SUB;
  const st = clamp(inp.steer, -1, 1), back = Math.abs(st) < Math.abs(c.steer) || st * c.steer < 0, rs = (back ? 9 : 4.6) * dt;
  c.steer += clamp(st - c.steer, -rs, rs);
  const wantB = clamp(inp.brake, 0, 1), wantG = wantB > 0.05 ? 0 : clamp(inp.throttle, 0, 1);
  c.gas += clamp(wantG - c.gas, -12 * dt, 4.5 * dt);
  c.brk += clamp(wantB - c.brk, -12 * dt, 6.5 * dt);
  const boost = inp.boost && c.ers > 0.01 && c.gas > 0.5 && c.speed > 15;
  let u = 0, v = 0, ax = 0, lock = 0, spin = 0, sr = 0, fy = 0;
  for (let q = 0; q < SUB; q++) {
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw);
    u = c.vx * s + c.vz * k;
    v = c.vx * k - c.vz * s;
    const au = Math.abs(u), N = (LAT_A + LAT_B * u * u) * grip * (1 - 0.05 * tow);
    const F = clamp(0.46 - c.ax * 42e-4, 0.34, 0.64), Nf = N * F, Nr = N * (1 - F) * 1.15;
    const tail = Math.atan2(v - AR * c.r, Math.max(au, 3)) / PR, loose = smooth((Math.abs(tail) - 0.75) / 0.7), into = tail * c.steer > 0, ask = c.steer * (into ? 1 - 0.75 * loose * AID : 1);
    ax = 0;
    let fb = 0, rx = 0;
    if (c.brk > 0.01) {
      if (u > 0.5) {
        const B = (BRAKE_A + BRAKE_B * u * u) * grip * c.brk;
        fb = B * 0.63;
        rx = -B * 0.37;
      } else rx = u > -7 ? -7 * c.brk : 0;
    } else if (c.gas > 0.01) rx = c.gas * Math.min(THRUST, POWER * (1 + tow * 0.2 + (boost ? 0.2 : 0)) / Math.max(u, 1));
    else if (u > 1) rx = -2.4;
    lock = u > 12 && c.brk > 0.95 && Math.abs(c.steer) > 0.85 && fb > Nf ? 1 : 0;
    const useF = Math.min(1, fb / Nf), latF = Math.max(lock ? 0.5 : 0.62, Math.sqrt(1 - useF * useF * 0.92));
    if (fb && Math.abs(c.steer) > 0.3) fb *= 1 - 0.22 * Math.abs(c.steer) * AID;
    if (rx > 0) rx *= 1 - AID * clamp(loose * 0.8 + Math.max(0, Math.abs(c.steer) - 0.35) * clamp(1.35 - u / 48, 0, 0.75), 0, 0.85);
    const over = rx > 0 ? rx / Nr : 0;
    spin = clamp((over - 0.9) * 3, 0, 1);
    if (rx > 0) rx = Math.min(rx, Nr * (1 - 0.12 * spin));
    const useR = Math.min(1, Math.abs(rx) / Nr) * (rx > 0 ? 0.78 : 0.7), latR = Math.max(rx > 0 ? 0.5 : 0.66, Math.sqrt(1 - useR * useR));
    const vf = v + AF * c.r, bf = Math.atan2(vf, Math.max(au, 3)), delta = clamp(bf - Math.sign(u || 1) * ask * PF * 1.04, -0.44, 0.44), Ff = -Nf * latF * grab((bf - delta) / PF);
    sr = Math.atan2(v - AR * c.r, Math.max(au, 3));
    const Fr = -Nr * latR * grab(sr / PR);
    fy = Ff * Math.cos(delta) + Fr;
    ax = rx - fb - Ff * Math.sin(delta) * Math.sign(u || 1) - DRAG * (1 - tow * 0.2) * u * au - c.slope * 6 * (s * c.cx + k * c.cz) - (sand ? 0.36 * u : off ? 0.13 * u : 0);
    const go = smooth((au - 2) / 5);
    let nu = u + ax * h;
    if (c.brk > 0.01 && u > 0 && nu < 0) nu = 0;
    if (c.gas < 0.01 && c.brk < 0.01 && Math.abs(nu) < 0.4) nu = 0;
    c.r += (AF * Ff * Math.cos(delta) - AR * Fr) / KZ * h * go;
    c.r *= 1 - (0.9 + 2.6 * loose * AID) * h;
    if (go < 1) c.r += (-u * Math.tan(c.steer * 0.34) / (AF + AR) - c.r) * Math.min(1, 14 * h) * (1 - go);
    const dv = (au < 2 ? 0 : fy) * h;
    let nv = v + dv;
    if (go < 1) nv *= 1 - Math.min(1, 14 * h) * (1 - go);
    if (Math.abs(nv) > Math.abs(v) + 2 * Math.abs(dv)) nv = v;
    c.vx = s * nu + k * nv;
    c.vz = k * nu - s * nv;
    c.yaw += c.r * h;
    c.x += c.vx * h;
    c.z += c.vz * h;
    c.ax += (ax - c.ax) * Math.min(1, 9 * h);
  }
  c.ers = clamp(c.ers + (boost ? -dt / 8 : c.brk > 0.2 && u > 12 ? dt / 7 * c.brk : c.gas > 0.1 ? dt / 60 : dt / 22), 0, 1);
  locate(t, c);
  wall(t, c);
  c.speed = c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw);
  c.sr = sr;
  c.latG += (fy / 9.8 - c.latG) * Math.min(1, dt * 10);
  c.lonG += (ax / 9.8 - c.lonG) * Math.min(1, dt * 10);
  const slide = c.speed > 5 && (Math.abs(sr) > PR * 1.7 || spin > 0.35 && Math.abs(c.steer) > 0.3);
  c.flags = (c.brk > 0.2 ? F_BRAKE : 0) | (slide ? F_SLIDE : 0) | (off ? F_OFF : 0) | (c.safe > 0 ? F_SAFE : 0) | ((c.lk = lock ? (c.lk || 0) + dt : 0) > 0.3 ? F_LOCK : 0) | (boost ? F_BOOST : 0);
}
function shove(c, jx, jz, px, pz, turn = 0.75) {
  c.vx += jx;
  c.vz += jz;
  const rx = px - c.x, rz = pz - c.z;
  c.r = clamp(c.r + (rz * jx - rx * jz) / KZ * turn, -7, 7);
}
var spinAt = (c, px, pz) => [c.vx + c.r * (pz - c.z), c.vz - c.r * (px - c.x)];
var CORNERS = [[HL, HW], [HL, -HW], [-HL, HW], [-HL, -HW]];
function wall(t, c) {
  c.hit = 0;
  const lx = -c.cz, lz = c.cx, s = Math.sin(c.yaw), k = Math.cos(c.yaw), I = (c.i + 1) % t.n, R = t.lr[c.i] + (t.lr[I] - t.lr[c.i]) * c.f, L = t.ll[c.i] + (t.ll[I] - t.ll[c.i]) * c.f, on2 = [];
  let worst = 0, side = 0;
  for (const [a, b] of CORNERS) {
    const ox = s * a + k * b, oz = k * a - s * b, d = c.d + ox * lx + oz * lz, over = d > 0 ? d - R : -d - L;
    if (over > -0.03) on2.push([ox, oz, d > 0 ? 1 : -1]);
    if (over > worst) {
      worst = over;
      side = d > 0 ? 1 : -1;
    }
  }
  if (!on2.length) return;
  const v0 = Math.hypot(c.vx, c.vz);
  if (side) {
    c.x -= lx * side * worst;
    c.z -= lz * side * worst;
    c.d -= side * worst;
  }
  for (let q = 0; q < 4; q++) for (const [ox, oz, g2] of on2) {
    const nx = lx * g2, nz = lz * g2, px = c.x + ox, pz = c.z + oz, [wx, wz] = spinAt(c, px, pz), vn = wx * nx + wz * nz;
    if (vn <= 0) continue;
    if (vn > c.hit) {
      c.hit = vn;
      c.hx = px;
      c.hz = pz;
    }
    const arm = oz * nx - ox * nz, j = vn * (q === 0 && vn > 2 ? 1.2 : 1) / (1 + arm * arm / KZ), tx = -nz, tz = nx, f = clamp(-(wx * tx + wz * tz) * 0.3, -j * 0.3, j * 0.3);
    shove(c, -nx * j + tx * f, -nz * j + tz * f, px, pz, 1);
  }
  if (v0 > 3) {
    c.r *= 0.9;
    return;
  }
  const g = on2[0][2], head = Math.abs(s * lx + k * lz);
  if ((c.vx * lx + c.vz * lz) * g < -0.02) return;
  if (Math.hypot(c.vx, c.vz) < 0.5) {
    if (head > 0.75 && on2.every((q) => q[2] === g)) c.vx = c.vz = c.r = 0;
    else c.r *= 0.7;
  }
}
var free = (a, b) => (a.flags | b.flags) & F_SAFE || a.safe > 0 || b.safe > 0;
function collide(a, b, ma = true, mb = false, soft = false) {
  const dx = a.x - b.x, dz = a.z - b.z;
  if (dx * dx + dz * dz > 32 || Math.abs(a.y - b.y) > 2.2 || free(a, b)) return null;
  const as = Math.sin(a.yaw), ac = Math.cos(a.yaw), bs = Math.sin(b.yaw), bc = Math.cos(b.yaw);
  let deep = 1e9, nx = 0, nz = 0;
  for (const [x, z] of [[as, ac], [ac, -as], [bs, bc], [bc, -bs]]) {
    const ra = HL * Math.abs(as * x + ac * z) + HW * Math.abs(ac * x - as * z), rb = HL * Math.abs(bs * x + bc * z) + HW * Math.abs(bc * x - bs * z), d = dx * x + dz * z, o = ra + rb - Math.abs(d);
    if (o <= 0) return null;
    if (o < deep) {
      deep = o;
      const g = d < 0 ? -1 : 1;
      nx = x * g;
      nz = z * g;
    }
  }
  let px = 0, pz = 0, n = 0;
  const inside = (o, os2, oc, x, z) => {
    const X = x - o.x, Z = z - o.z;
    return Math.abs(X * os2 + Z * oc) <= HL + 0.02 && Math.abs(X * oc - Z * os2) <= HW + 0.02;
  };
  for (const e of [-HL, HL]) for (const w of [-HW, HW]) {
    let x = a.x + as * e + ac * w, z = a.z + ac * e - as * w;
    if (inside(b, bs, bc, x, z)) {
      px += x;
      pz += z;
      n++;
    }
    x = b.x + bs * e + bc * w;
    z = b.z + bc * e - bs * w;
    if (inside(a, as, ac, x, z)) {
      px += x;
      pz += z;
      n++;
    }
  }
  if (n) {
    px /= n;
    pz /= n;
  } else {
    px = (a.x + b.x) / 2;
    pz = (a.z + b.z) / 2;
  }
  const push = Math.min(deep, 0.5) * (ma && mb ? 0.5 : 0.55);
  if (ma) {
    a.x += nx * push;
    a.z += nz * push;
  }
  if (mb) {
    b.x -= nx * push;
    b.z -= nz * push;
  }
  const [ax, az] = spinAt(a, px, pz), [bx, bz] = spinAt(b, px, pz), rx = ax - bx, rz = az - bz, vn = rx * nx + rz * nz, out = { v: Math.max(0, -vn), x: px, z: pz, jx: 0, jz: 0, f: dx * b.cx + dz * b.cz };
  if (vn >= 0 || soft) return out;
  const aa = (pz - a.z) * nx - (px - a.x) * nz, ab = (pz - b.z) * nx - (px - b.x) * nz, j = -vn * (vn < -2 ? 1.28 : 1) / (2 + (aa * aa + ab * ab) / KZ * 0.75), tx = -nz, tz = nx, vt = rx * tx + rz * tz, f = clamp(-vt * 0.25, -j * 0.3, j * 0.3);
  out.jx = nx * j + tx * f;
  out.jz = nz * j + tz * f;
  if (ma) shove(a, out.jx, out.jz, px, pz);
  if (mb) shove(b, -out.jx, -out.jz, px, pz);
  return out;
}
function touch(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z;
  if (dx * dx + dz * dz > 34 || Math.abs(a.y - b.y) > 3 || free(a, b)) return null;
  const f = dx * b.cx + dz * b.cz, side = Math.abs(a.d - b.d);
  if (Math.abs(f) > 5.5 || side > 2.1) return null;
  const l = Math.hypot(dx, dz) || 1;
  return { v: -((a.vx - b.vx) * dx + (a.vz - b.vz) * dz) / l, f, along: -Math.sign(f) * ((a.vx - b.vx) * b.cx + (a.vz - b.vz) * b.cz) };
}
function towFrom(a, others) {
  let best = 0;
  if (a.speed < 30) return 0;
  const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
  for (const b of others) {
    if (b === a || Math.abs(a.y - b.y) > 3) continue;
    const dx = b.x - a.x, dz = b.z - a.z, f = dx * s + dz * c;
    if (f > 4 && f < 38 && Math.abs(dx * c - dz * s) < 1.8) best = Math.max(best, 1 - (f - 4) / 34);
  }
  return best;
}
function safeSpeed(t, c, ahead) {
  const k = c.i + c.f + Math.max(0, c.speed) * ahead / t.ds, i = Math.floor(k);
  return (t.v[i % t.n] + (t.v[(i + 1) % t.n] - t.v[i % t.n]) * (k - i)) * Math.sqrt(c.mu || 1);
}
function aim(t, c, d, reach = 0) {
  const u = Math.max(c.speed, 0), Ld = reach || 9 + u * 0.3, k = Math.round(c.i + c.f + Ld / t.ds) % t.n, gx = t.x[k] - t.tz[k] * d - c.x, gz = t.z[k] + t.tx[k] * d - c.z, go = Math.hypot(c.vx, c.vz) > 6 && u > 5 ? Math.atan2(c.vx, c.vz) : c.yaw;
  let e = Math.atan2(gx, gz) - go;
  e = Math.atan2(Math.sin(e), Math.cos(e));
  if (Math.abs(e) > 1.7) return { steer: -Math.sign(e) };
  const cap = Math.min(Math.max(u, 1) / 8.5, (LAT_A + LAT_B * u * u) * (c.mu || 1) / Math.max(u, 1)), y = clamp((2 * Math.max(u, 4) * Math.sin(e) / Ld * 1.04 + (u > 9 ? (2 * u * Math.sin(e) / Ld - c.r) * 0.22 : 0)) / cap, -1.1, 1.1), a = Math.abs(y);
  return { steer: clamp(-Math.sign(y) * a * (0.62 + 0.3 * a * a * a), -1, 1) };
}
function botInput(t, c, bot, others) {
  const u = Math.max(c.speed, 0), n = t.n, ac = t.cn.length ? t.cn[t.nx[c.i]] : null, gap = ac ? (ac[0] - c.i + n) % n * t.ds : 999, inside = ac ? ac[1] : 1, A = bot.aggr ?? 0.4;
  let ahead = null, af = 40, behind = null, bf = -26;
  for (const o of others) {
    if (o === c || Math.abs(o.y - c.y) > 3 || o.flags & F_SAFE) continue;
    const f = (o.x - c.x) * c.cx + (o.z - c.z) * c.cz, s = Math.abs(o.d - c.d);
    if (s > 9) continue;
    if (f > 1 && f < af) {
      af = f;
      ahead = o;
    }
    if (f < 0 && f > bf) {
      bf = f;
      behind = o;
    }
  }
  if (ac && bot.ck !== t.nx[c.i]) {
    bot.ck = t.nx[c.i];
    bot.plan = 0;
    bot.late = 1;
    bot.rolled = false;
    bot.wide = Math.random() < (bot.push ?? 0.3);
  }
  if (ac && !bot.rolled && gap < 60 + u * 1.3 && !bot.done && !bot.tame) {
    const R = Math.random(), pressed = behind && bf > -14;
    bot.rolled = true;
    if (ahead && af < 11 + u * 0.24 && u > ahead.speed - 4 && R < A) {
      const shut = ahead.d * inside > 1.6;
      bot.plan = shut ? 2 : 1;
      bot.late = shut ? 1.01 : 1.045 + A * 0.065;
    } else if (pressed && behind.speed > u - 3 && R < (bot.def ?? 0.35)) bot.plan = 3;
    else if (Math.random() < (bot.slip ?? 0.025) * (pressed ? 1.8 : 1)) {
      bot.plan = 4;
      bot.late = 1.06 + Math.random() * 0.05;
    }
  }
  const Ld = 9 + u * 0.3, k = Math.round(c.i + c.f + Ld / t.ds) % n, hw = Math.min(t.w[c.i], t.w[k]);
  let want = t.line[k] + bot.lane, room = 3.1;
  if (bot.plan === 1) {
    want = inside * (hw - 1.5);
    room = 0;
  } else if (bot.plan === 2) want = -inside * (hw - 1.6);
  else if (bot.plan === 3) want = gap > 40 ? inside * (hw - 2.6) : want * 0.5 + inside * (hw - 2.6) * 0.5;
  let v = safeSpeed(t, c, 0.1) * bot.pace * (gap > 12 ? bot.late || 1 : 1), stuck = false, yields = false, shove2 = 0, rub = 0;
  for (const o of others) {
    if (o === c || Math.abs(o.y - c.y) > 3 || o.flags & F_SAFE) continue;
    const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.cx + dz * c.cz, side = o.d - c.d, as = Math.abs(side);
    if (f > 0 && f < 9 + u * 0.25 && as < 2.7 && o.speed < u + 2) {
      if (room) want += (o.d > 0 ? -1 : 1) * (bot.clean ? 3.8 : room);
    } else if (Math.abs(f) < 5.5 && as < 3) want -= Math.sign(side || 1) * (bot.wide && gap > 60 ? -(bot.push ?? 0.3) * 0.9 : 1.2);
    if (Math.abs(f) < 4.7 && as < 2.05) {
      rub = -Math.sign(side || 1);
    }
    const du = u - o.speed;
    if (f > 0 && f < 10 + Math.max(0, du) ** 2 / 26 && du > -2) {
      const soon = side + ((o.vx - c.vx) * -c.cz + (o.vz - c.vz) * c.cx) * Math.min(0.5, f / Math.max(du, 8));
      if (Math.min(as, Math.abs(soon)) < (bot.plan === 1 ? 1.75 : 2.1)) v = Math.min(v, Math.max(o.speed < 9 ? 7 : 0, o.speed + Math.sqrt(2 * 17 * Math.max(0, f - 6.2)) - (f < 5.6 ? 1.5 : 0) + (bot.push > 0.5 ? 1.2 : 0)));
    }
    if (u < 8 && v > 14 && dx * dx + dz * dz < 25) {
      stuck = true;
      yields = f > 0.3 || f > -0.3 && o.id < c.id;
      shove2 = Math.sign(side || 1);
    }
  }
  bot.off = bot.off ?? c.d;
  bot.off += (want - bot.off) * (bot.plan === 1 ? 0.06 : 0.04);
  if (rub) {
    const to = c.d + rub * (u < 15 ? 2.2 : 1.1);
    if ((to - bot.off) * rub > 0) bot.off += (to - bot.off) * 0.3;
  }
  bot.jam = stuck ? (bot.jam || 0) + 1 : Math.max(0, (bot.jam || 0) - 3);
  if (bot.jam > 60) {
    bot.jam = 0;
    if (yields) bot.lift = 45;
    else bot.off = c.d - shove2 * 2.4;
  }
  if (bot.lift > 0) {
    bot.lift--;
    return { steer: 0, throttle: 0, brake: u > 0.5 ? 1 : 0 };
  }
  const boost = gap > 90 && u > 35 && !bot.done && (ahead && af < 26 ? c.ers > 0.12 : behind ? c.ers > 0.3 : c.ers > 0.85);
  const A1 = aim(t, c, clamp(bot.off, -hw + 1.2, hw - 1.2), Ld), ease = 1 - clamp(Math.abs(A1.steer) * 1.1 - 0.2, 0, 1) * clamp(1.5 - u / 45, 0, 0.75) - (Math.abs(c.sr || 0) > 0.16 ? 0.5 : 0);
  return { ...A1, throttle: (u < v ? 1 : u < v + 1 ? 0.4 : 0) * Math.max(0, ease), brake: u > v + 1.5 ? clamp((u - v) / 4.5, 0.2, 1) : 0, boost };
}

// src/shared/track.js
var WIDER = 2.6;
var RMIN = 11;
var DS = 3;
var SEP = HALF * 2 + 4.5;
var CLEAR = 7;
var SLOPE = 0.095;
var mod = (a, n) => (a % n + n) % n;
function resample(P, step) {
  const n = P.length, cum = [0];
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n];
    cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const L = cum[n], m = Math.min(5e3, Math.max(12, Math.round(L / step) || 12)), out = [];
  let k = 0;
  for (let j = 0; j < m; j++) {
    const s = j / m * L;
    while (k < n - 1 && cum[k + 1] < s) k++;
    const a = P[k], b = P[(k + 1) % n], t = (s - cum[k]) / (cum[k + 1] - cum[k] || 1);
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}
var length = (P) => {
  let L = 0;
  for (let i = 0; i < P.length; i++) {
    const b = P[(i + 1) % P.length];
    L += Math.hypot(b[0] - P[i][0], b[1] - P[i][1]);
  }
  return L;
};
function smooth2(P, passes) {
  const n = P.length;
  for (let k = 0; k < passes; k++) {
    const Q = P.map((p) => [p[0], p[1]]);
    for (let i = 0; i < n; i++) {
      const a = Q[(i + n - 1) % n], b = Q[(i + 1) % n];
      P[i][0] = Q[i][0] * 0.5 + (a[0] + b[0]) * 0.25;
      P[i][1] = Q[i][1] * 0.5 + (a[1] + b[1]) * 0.25;
    }
  }
  return P;
}
function curvature(P) {
  const n = P.length, K = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n];
    const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1];
    K[i] = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2) / ((Math.hypot(x1, y1) + Math.hypot(x2, y2)) / 2 || 1);
  }
  return K;
}
function openCorners(P, step) {
  for (let round = 0; round < 14; round++) {
    let bad = 0;
    for (let k = 0; k < 25; k++) {
      const K = curvature(P), n = P.length;
      let any = 0;
      const mv = /* @__PURE__ */ new Map();
      for (let i = 0; i < n; i++) if (Math.abs(K[i]) > 1 / RMIN) {
        any++;
        for (let o = -2; o <= 2; o++) {
          const j = mod(i + o, n), a = P[(j + n - 1) % n], b = P[(j + 1) % n];
          mv.set(j, [(a[0] + b[0]) / 2 - P[j][0], (a[1] + b[1]) / 2 - P[j][1]]);
        }
      }
      for (const [j, [x, y]] of mv) {
        P[j][0] += x * 0.8;
        P[j][1] += y * 0.8;
      }
      bad = any;
      if (!any) break;
    }
    P = resample(P, step);
    if (!bad) break;
  }
  return P;
}
function rebuildHairpins(P, step) {
  const R = 13, W = Math.round(R * 1.9 / step), near = Math.round(R * 1.57 / step);
  for (let round = 0; round < 24; round++) {
    const n = P.length;
    if (n < W * 6) return P;
    const H = P.map((p, i) => {
      const q = P[(i + 1) % n];
      return Math.atan2(q[1] - p[1], q[0] - p[0]);
    }), D = H.map((h, i) => {
      const d = h - H[mod(i - 1, n)];
      return Math.atan2(Math.sin(d), Math.cos(d));
    }), gap = (i, k) => {
      const a = P[mod(i - k, n)], b = P[(i + k) % n];
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    }, rough = (i) => {
      for (let o = -near; o <= near; o++) if (Math.abs(D[mod(i + o, n)]) > step / RMIN) return true;
      return false;
    };
    let best = -1, top = 2.2, T = 0;
    for (let o = -W; o <= W; o++) T += D[mod(o, n)];
    for (let i = 0; i < n; i++) {
      const g = Math.abs(T) > top ? gap(i, near) : 1e9;
      if (g < 2 * R * 0.9 || g < 2 * R * 1.5 && rough(i)) {
        top = Math.abs(T);
        best = i;
      }
      T += D[(i + W + 1) % n] - D[mod(i - W, n)];
    }
    if (best < 0) return P;
    let c = 0, m = 0;
    for (let o = -W; o <= W; o++) {
      const a = Math.abs(D[mod(best + o, n)]);
      c += a * o;
      m += a;
    }
    const tip = mod(best + Math.round(c / m), n), t = P[tip], side = Math.sign(D.reduce((q, _, o) => o <= 2 * W ? q + D[mod(best + o - W, n)] : q, 0)) || 1;
    const kMax = Math.floor(n * 0.4), w = Math.max(R, Math.min(R * 1.5, gap(tip, near) / 2));
    let k0 = 2;
    while (k0 < kMax && gap(tip, k0) < 2 * w) k0++;
    if (k0 >= kMax) return P;
    let mid = [];
    for (let k = k0; k > 0; k--) {
      const a = P[mod(tip - k, n)], b = P[(tip + k) % n], q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (Math.hypot(q[0] - t[0], q[1] - t[1]) > w + step * 0.5) mid.push(q);
    }
    if (!mid.length) {
      const a = P[mod(tip - k0, n)], b = P[(tip + k0) % n];
      mid = [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]];
    }
    for (let q = 0; q < 4; q++) mid = mid.map((p, i) => i && i < mid.length - 1 ? [0, 1].map((z) => (mid[i - 1][z] + 2 * p[z] + mid[i + 1][z]) / 4) : p);
    const e = mid[mid.length - 1], l = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1, ax = (t[0] - e[0]) / l, ay = (t[1] - e[1]) / l, C = [t[0] - ax * w, t[1] - ay * w], out = [], back = [];
    mid.forEach((p, i) => {
      const a = mid[Math.max(0, i - 1)], b = mid[i + 1] || t, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx2 = -(b[1] - a[1]) / d * side, ny2 = (b[0] - a[0]) / d * side;
      out.push([p[0] - nx2 * w, p[1] - ny2 * w]);
      back.unshift([p[0] + nx2 * w, p[1] + ny2 * w]);
    });
    const nx = -ay * side, ny = ax * side;
    for (let q = 0; q <= 10; q++) {
      const f = q / 10 * Math.PI, x = -Math.cos(f) * w, y = Math.sin(f) * w;
      out.push([C[0] + nx * x + ax * y, C[1] + ny * x + ay * y]);
    }
    const rest = [];
    for (let k = k0 + 1; k < n - k0; k++) rest.push(P[(tip + k) % n]);
    P = resample(out.concat(back, rest), step);
  }
  return P;
}
function crossings(P) {
  const n = P.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], rx = b[0] - a[0], ry = b[1] - a[1];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = P[j];
      if (Math.abs(c[0] - a[0]) > 14 || Math.abs(c[1] - a[1]) > 14) continue;
      const d = P[(j + 1) % n], sx = d[0] - c[0], sy = d[1] - c[1], den = rx * sy - ry * sx;
      if (!den) continue;
      const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
      if (t >= 0 && t < 1 && u >= 0 && u < 1) out.push({ i, j, sin: Math.abs(den) / (Math.hypot(rx, ry) * Math.hypot(sx, sy)), x: a[0] + rx * t, y: a[1] + ry * t });
    }
  }
  return out;
}
var arc = (a, b, n) => {
  const d = Math.abs(a - b);
  return Math.min(d, n - d);
};
function exempt(i, j, X, n, step) {
  for (const c of X) {
    const z = (SEP * 1.35 / Math.max(0.3, c.sin) + 8) / step;
    if (arc(i, c.i, n) < z && arc(j, c.j, n) < z || arc(i, c.j, n) < z && arc(j, c.i, n) < z) return true;
  }
  return false;
}
function tooClose(P, step, X, push) {
  const n = P.length, gap = Math.ceil(62 / step);
  let worst = null;
  for (let i = 0; i < n; i++) for (let j = i + gap; j < n; j++) {
    if (n - (j - i) < gap) continue;
    const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1];
    if (dx > SEP || dx < -SEP || dy > SEP || dy < -SEP) continue;
    const d = Math.hypot(dx, dy);
    if (d >= SEP || exempt(i, j, X, n, step)) continue;
    if (!worst || d < worst.d) worst = { d, x: (P[i][0] + P[j][0]) / 2, y: (P[i][1] + P[j][1]) / 2 };
    if (push) {
      const f = (SEP + 0.6 - d) * 0.22 / (d || 1);
      P[i][0] -= dx * f;
      P[i][1] -= dy * f;
      P[j][0] += dx * f;
      P[j][1] += dy * f;
    }
  }
  return worst;
}
function solveHeights(P, X, step) {
  const n = P.length;
  if (!X.length) return new Float32Array(n);
  const zones = X.map((c) => {
    const w = Math.ceil(((HALF + 3) / Math.max(0.3, c.sin) + 9) / step), A = [], B = [];
    for (let o = -w; o <= w; o++) {
      A.push(mod(c.i + o, n));
      B.push(mod(c.j + o, n));
    }
    return [A, B];
  });
  let best = null, bestMax = 1e9;
  for (let mask = 0; mask < 1 << X.length; mask++) {
    const h = new Float32Array(n);
    let ok = false;
    for (let it = 0; it < 24; it++) {
      let ch = false;
      zones.forEach((z, k) => {
        const [up, dn] = mask >> k & 1 ? z : [z[1], z[0]];
        let m = 0;
        for (const j of dn) if (h[j] > m) m = h[j];
        for (const i of up) if (h[i] < m + CLEAR - 0.01) {
          h[i] = m + CLEAR;
          ch = true;
        }
      });
      if (!ch) {
        ok = true;
        break;
      }
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < n; i++) {
          const p = h[mod(i - 1, n)] - SLOPE * step;
          if (h[i] < p) h[i] = p;
        }
        for (let i = n - 1; i >= 0; i--) {
          const p = h[(i + 1) % n] - SLOPE * step;
          if (h[i] < p) h[i] = p;
        }
      }
    }
    const mx = Math.max(...h);
    if (ok && mx < bestMax) {
      bestMax = mx;
      best = h;
    }
  }
  if (!best || bestMax > 24) return null;
  for (let k = 0; k < 14; k++) {
    const q = best.slice();
    for (let i = 0; i < n; i++) best[i] = (q[mod(i - 1, n)] + q[i] * 2 + q[(i + 1) % n]) / 4;
  }
  for (const c of X) if (Math.abs(best[c.i] - best[c.j]) < 5.4) return null;
  return best;
}
var SHEET = 1.5;
var UNIT = 0.95;
var LMIN = 1350;
var LMAX = 7300;
var MAXBRIDGES = 4;
var LOOP = 135;
var shortArc = (c, n, ds) => Math.min(c.j - c.i, n - (c.j - c.i)) * ds;
function verdicts(X, n, ds) {
  const ok = X.filter((c) => c.bridge = c.sin >= 0.42 && shortArc(c, n, ds) >= LOOP);
  if (ok.length > MAXBRIDGES) ok.sort((a, b) => shortArc(b, n, ds) - shortArc(a, n, ds)).slice(MAXBRIDGES).forEach((c) => c.bridge = false);
  return X;
}
function untangle(P, c, ds) {
  const { i, j } = c, n = P.length;
  if ((j - i) * ds < LOOP) return P.slice(0, i + 1).concat(P.slice(j + 1));
  if ((n - (j - i)) * ds < LOOP) return P.slice(i + 1, j + 1);
  return P.slice(0, i + 1).concat(P.slice(i + 1, j + 1).reverse(), P.slice(j + 1));
}
function fatten(P, w) {
  let mx = 0, my = 0, a = 0, b = 0, c = 0;
  for (const [x, y] of P) {
    mx += x / P.length;
    my += y / P.length;
  }
  for (const [x, y] of P) {
    a += (x - mx) ** 2;
    b += (x - mx) * (y - my);
    c += (y - my) ** 2;
  }
  const t = Math.atan2(2 * b, a - c) / 2, ux = -Math.sin(t), uy = Math.cos(t);
  let lo = 1e9, hi = -1e9;
  for (const [x, y] of P) {
    const d = (x - mx) * ux + (y - my) * uy;
    lo = Math.min(lo, d);
    hi = Math.max(hi, d);
  }
  if (hi - lo >= w) return;
  const f = w / Math.max(1, hi - lo) - 1;
  for (const p of P) {
    const d = ((p[0] - mx) * ux + (p[1] - my) * uy) * f;
    p[0] += ux * d;
    p[1] += uy * d;
  }
}
function buildTrack(points, flip = false, start = 0, unit = UNIT) {
  let P = [];
  for (const p of points) if (!P.length || Math.hypot(p[0] - P[P.length - 1][0], p[1] - P[P.length - 1][1]) > 1e-6) P.push([+p[0], +p[1]]);
  const raw = P.length > 2 ? length(P) : 0;
  if (P.length < 6 || !(raw > 150)) return { ok: false, msg: "Draw a bigger loop." };
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of P) {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, st = 4;
  let k = unit, fixed = [], grow = 1;
  for (let round = 0; round < 16; round++) {
    const last = round >= 13;
    fixed = [];
    let Q = resample(P.map((p) => [(p[0] - cx) * k, (p[1] - cy) * k]), st);
    Q = smooth2(Q, 1 + (round > 4 ? (round - 4) ** 2 * 5 : 0));
    if (round > 8) fatten(Q, 45 * (round - 8));
    if (last) {
      const n = Q.length;
      Q = resample(smooth2(resample(Q, length(Q) / 60), 6 + (round - 13) * 40), st);
    }
    const L0 = length(Q);
    if (!(L0 > 60)) return { ok: false, msg: "Draw a bigger loop." };
    if (L0 * grow < LMIN || L0 > LMAX) {
      const f = L0 > LMAX ? LMAX * 0.97 / L0 : LMIN * 1.03 / L0;
      k *= f;
      for (const q of Q) {
        q[0] *= f;
        q[1] *= f;
      }
      Q = resample(Q, st);
    }
    const tight = [];
    {
      const K = curvature(smooth2(Q.map((q) => q.slice()), 1)), n = Q.length;
      for (let i = 0; i < n; i++) if (Math.abs(K[i]) > 1 / (RMIN - 2) && Math.abs(K[i]) >= Math.abs(K[mod(i - 1, n)]) && Math.abs(K[i]) > Math.abs(K[(i + 1) % n])) tight.push(Q[i].slice());
    }
    if (unit === SHEET && round < 9) Q = rebuildHairpins(Q, st);
    Q = openCorners(Q, st);
    let X = verdicts(crossings(Q), Q.length, st);
    const drop2 = (c) => {
      if (shortArc(c, Q.length, st) > 48) fixed.push([c.x, c.y]);
      Q = untangle(Q, c, st);
      if (Q.length < 24) return false;
      Q = openCorners(smooth2(resample(Q, st), 4), st);
      X = verdicts(crossings(Q), Q.length, st);
      return true;
    };
    let alive = true;
    for (let t = 0; t < 40 && alive; t++) {
      const c = X.filter((c2) => !c2.bridge).sort((a, b) => shortArc(a, Q.length, st) - shortArc(b, Q.length, st))[0];
      if (!c) break;
      alive = drop2(c);
    }
    if (!alive || X.some((c) => !c.bridge)) continue;
    for (let r = 0; r < 60; r++) {
      if (!tooClose(Q, st, X, true)) break;
      smooth2(Q, 1);
      if (r % 6 === 5) {
        Q = openCorners(resample(Q, st), st);
        X = crossings(Q);
      }
    }
    Q = openCorners(resample(Q, st), st);
    Q = smooth2(resample(Q, DS), 1);
    Q = resample(Q, DS);
    X = verdicts(crossings(Q), Q.length, DS);
    const L = length(Q), close = tooClose(Q, DS, X, false);
    if (X.some((c) => !c.bridge)) {
      if (round > 1) grow = 1;
      continue;
    }
    if (!(L > LMIN * 0.72) || L > LMAX * 1.15) {
      if (!last) {
        k *= L > LMAX ? 0.93 : 1.1;
        continue;
      }
    }
    if (close && close.d < SEP - 2.2) {
      if (L * 1.13 < LMAX) {
        k *= 1.13;
        grow = 9;
      }
      continue;
    }
    if (flip) {
      Q.reverse();
      X = verdicts(crossings(Q), Q.length, DS);
    }
    let h = solveHeights(Q, X, DS);
    if (!h) {
      const c = X.sort((a, b) => shortArc(a, Q.length, DS) - shortArc(b, Q.length, DS))[0];
      Q = openCorners(smooth2(resample(untangle(Q, c, DS), DS), 6), DS);
      fixed.push([c.x, c.y]);
      X = verdicts(crossings(Q), Q.length, DS);
      if (X.some((c2) => !c2.bridge) || (h = tooClose(Q, DS, X, false)) && h.d < SEP - 2.2 || !(h = solveHeights(Q, X, DS))) continue;
    }
    {
      const K = curvature(Q);
      if (K.some((k2) => Math.abs(k2) > 1 / 8.5)) continue;
    }
    const track = finish(Q, h, X.length, start), un = (p) => ({ x: p[0] / k + cx, y: p[1] / k + cy }), eased = /* @__PURE__ */ new Set();
    for (const p of tight) {
      let b = null, m = 34;
      track.cn.forEach(([i], q) => {
        const d = Math.hypot(track.x[i] - p[0], track.z[i] - p[1]);
        if (d < m) {
          m = d;
          b = q + 1;
        }
      });
      if (b) eased.add(b);
    }
    return { ok: true, track, map: (x, z) => [x / k + cx, z / k + cy], notes: { bridges: X.length, untangled: fixed.map(un), eased: [...eased].sort((a, b) => a - b), scaled: k > unit * 1.06 ? 1 : k < unit * 0.94 ? -1 : 0 } };
  }
  return { ok: false, msg: "This line did not make a circuit. Undo, or draw another loop." };
}
function finish(Q, h, bridges, shift) {
  const n = Q.length;
  let K = curvature(Q);
  for (let k = 0; k < 6; k++) {
    const q = K.slice();
    for (let i = 0; i < n; i++) K[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4;
  }
  let bs = 0, bl = -1;
  for (let i = 0; i < n; i++) {
    let l = 0;
    while (l < n && Math.abs(K[(i + l) % n]) < 45e-4 && h[(i + l) % n] < 0.3) l++;
    if (l > bl) {
      bl = l;
      bs = i;
    }
  }
  let start = mod(bs + Math.round(Math.min(Math.max(bl * 0.45, Math.min(30, bl * 0.8)), 48)), n);
  let startOk = true;
  const straight = Math.round(bl * DS), auto = start;
  if (shift) {
    start = mod(start + Math.round(shift * n), n);
    for (let o = -30; o < 6; o++) {
      const i = mod(start + o, n);
      if (h[i] > 0.5 || Math.abs(K[i]) > 1 / 70) startOk = false;
    }
    if (!startOk) start = auto;
  }
  const rot = (a) => Array.from({ length: n }, (_, i) => a[(i + start) % n]);
  Q = rot(Q);
  h = rot(h);
  K = rot(K);
  const apex = K.map((v, i) => {
    let m = 0;
    for (let o = -3; o <= 3; o++) m = Math.max(m, Math.abs(K[mod(i + o, n)]));
    return h[i] > 0.3 ? 0 : Math.max(0, Math.min(1, (m - 1 / 55) / (1 / 20 - 1 / 55)));
  });
  let w = Array(n).fill(HALF);
  const before = Math.round(85 / DS), after = Math.round(30 / DS);
  for (let i = 0; i < n; i++) if (apex[i]) for (let o = -before; o <= after; o++) {
    const q = o < 0 ? Math.min(1, (1 + o / before) * 1.7) : 1 - o / after * 0.6, j = mod(i + o, n);
    w[j] = Math.max(w[j], HALF + WIDER * apex[i] * q * q * (3 - 2 * q));
  }
  const ll = [], lr = [];
  for (let i = 0; i < n; i++) {
    const a = Q[mod(i - 1, n)], b = Q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l;
    const base = h[i] > 0.8 ? HALF + 1.3 : w[i] + 6.5;
    let R = base, L = base;
    const inner = Math.max(HALF + 0.9, 1 / Math.max(1e-6, Math.abs(K[i])) - 2);
    if (K[i] > 0) R = Math.min(R, inner);
    else L = Math.min(L, inner);
    for (let j = 0; j < n; j++) {
      if (arc(i, j, n) * DS < 45 || Math.abs(h[i] - h[j]) > 4.5) continue;
      const dx = Q[j][0] - Q[i][0], dz = Q[j][1] - Q[i][1];
      if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue;
      const d = Math.hypot(dx, dz), side = dx * nx + dz * nz, lim = Math.max(HALF + 0.9, d / 2 - 0.8);
      if (side > 0) R = Math.min(R, lim);
      else L = Math.min(L, lim);
    }
    lr.push(R);
    ll.push(L);
  }
  const ease = (a) => {
    let q = a.map((_, i) => {
      let m = 99;
      for (let o = -5; o <= 5; o++) m = Math.min(m, a[mod(i + o, n)]);
      return m;
    });
    for (let k = 0; k < 6; k++) q = q.map((v, i) => (q[mod(i - 1, n)] + 2 * v + q[(i + 1) % n]) / 4);
    return q;
  };
  const cn = [];
  for (let i = 0; i < n; ) {
    const s = Math.abs(K[i]) > 1 / 130 ? Math.sign(K[i]) : 0;
    if (!s) {
      i++;
      continue;
    }
    let j = i, m = i;
    while (j < n && Math.sign(K[j]) === s && Math.abs(K[j]) > 1 / 130) {
      if (Math.abs(K[j]) > Math.abs(K[m])) m = j;
      j++;
    }
    if (j - i > 5) cn.push([m, s]);
    i = j;
  }
  const r2 = (a) => a.map((v) => Math.round(v * 100) / 100);
  ll.splice(0, n, ...ease(ll));
  lr.splice(0, n, ...ease(lr));
  w = w.map((v, i) => Math.max(HALF, Math.min(v, ll[i] - 1.2, lr[i] - 1.2)));
  w = ease(w).map((v, i) => Math.min(v, Math.max(HALF, Math.min(ll[i], lr[i]) - 1)));
  return hydrate({ x: r2(Q.map((p) => p[0])), z: r2(Q.map((p) => p[1])), h: r2(h), ll: r2(ll), lr: r2(lr), w: r2(w), cn, straight, bridges, startOk });
}
var packTrack = (t) => ({ x: t.x, z: t.z, h: t.h, ll: t.ll, lr: t.lr, w: t.w, cn: t.cn, straight: t.straight, bridges: t.bridges });
function hydrate(t) {
  const n = t.x.length;
  let L = 0;
  t.n = n;
  t.tx = new Float32Array(n);
  t.tz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = mod(i - 1, n), b = (i + 1) % n, dx = t.x[b] - t.x[a], dz = t.z[b] - t.z[a], l = Math.hypot(dx, dz) || 1;
    t.tx[i] = dx / l;
    t.tz[i] = dz / l;
    L += Math.hypot(t.x[b] - t.x[i], t.z[b] - t.z[i]);
  }
  t.len = L;
  t.ds = L / n;
  t.w ||= Array(n).fill(HALF);
  const d = new Float32Array(n), px = (i) => t.x[i] - t.tz[i] * d[i], pz = (i) => t.z[i] + t.tx[i] * d[i];
  for (const [st, its] of [[14, 60], [8, 80], [4, 90], [2, 60], [1, 40]]) for (let k = 0; k < its; k++) for (let i = 0; i < n; i++) {
    const a = mod(i - st, n), b = (i + st) % n, ex = (px(a) + px(b)) / 2 - px(i), ez = (pz(a) + pz(b)) / 2 - pz(i);
    const M = t.w[i] - 1.7;
    d[i] = Math.max(-M, Math.min(M, d[i] + (-ex * t.tz[i] + ez * t.tx[i]) * 0.7));
  }
  for (let k = 0; k < 6; k++) {
    const q = d.slice();
    for (let i = 0; i < n; i++) d[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4;
  }
  t.line = d;
  const pts = Array.from({ length: n }, (_, i) => [px(i), pz(i)]), v = new Float32Array(n), seg = (i) => {
    const b = pts[(i + 1) % n];
    return Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]);
  };
  let K = curvature(pts);
  for (let k = 0; k < 4; k++) {
    const q = K.slice();
    for (let i = 0; i < n; i++) K[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4;
  }
  for (let i = 0; i < n; i++) {
    const R = 1 / Math.max(1e-5, Math.abs(K[i])), q = 1 - LAT_B * 0.9 * R;
    v[i] = q <= 0 ? VMAX : Math.min(VMAX, Math.sqrt(LAT_A * 0.9 * R / q));
  }
  const cap = v.slice();
  t.brake = new Uint8Array(n);
  for (let k = 0; k < 2; k++) for (let i = n - 1; i >= 0; i--) {
    const m = Math.sqrt(v[(i + 1) % n] ** 2 + 2 * (BRAKE_A + BRAKE_B * v[(i + 1) % n] ** 2) * 0.8 * seg(i));
    if (m < v[i]) v[i] = m;
  }
  for (let i = 0; i < n; i++) {
    const m = v[(i + 1) % n];
    t.brake[i] = v[i] < cap[i] - 1 && m < v[i] - 0.15 ? 1 : 0;
  }
  {
    const k = new Float32Array(n), m = new Float32Array(n);
    t.gs = new Int8Array(n);
    t.gk = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let q = 0;
      for (let o = -3; o < 3; o++) {
        const a = (i + o + n) % n, b = (a + 1) % n;
        q += t.tx[a] * t.tz[b] - t.tz[a] * t.tx[b];
      }
      k[i] = q / (6 * t.ds);
      m[i] = Math.abs(k[i]) > 1 / 130 && t.h[i] < 0.4 ? 1 : 0;
    }
    const w = Math.round(16 / t.ds);
    for (let i = 0; i < n; i++) {
      let q = 0, z = 0;
      for (let o = -w; o <= w; o++) {
        const j = (i + o + n) % n;
        q += m[j];
        z += m[j] * k[j];
      }
      t.gk[i] = Math.min(1, q / w * 0.9);
      t.gs[i] = z > 0 ? -1 : 1;
    }
    t.k = k;
  }
  t.nx = new Uint16Array(n);
  if (t.cn.length) for (let i = 0; i < n; i++) {
    let b = 0, m = 1e9;
    t.cn.forEach(([c], k) => {
      const d2 = (c - i + n) % n;
      if (d2 < m) {
        m = d2;
        b = k;
      }
    });
    t.nx[i] = b;
  }
  t.v = v;
  t.corners = t.cn.length;
  t.trap = Math.round(n * 0.12);
  {
    let b = 0;
    for (let i = Math.round(20 / t.ds); i < n; i++) if (t.brake[(i + 1) % n] && !t.brake[i] && v[i] > b + 0.5) {
      b = v[i];
      t.trap = (i - 3 + n) % n;
    }
  }
  return t;
}

// src/shared/circuits.js
var CIRCUITS = [
  { "id": "g-be-1925", "name": "Ardenne Forest", "country": "Belgium", "env": "forest", "desc": "Long, fast and up through the trees", "m": 1, "pts": [[-254, -813], [-274, -844], [-325, -914], [-344, -945], [-355, -966], [-363, -988], [-366, -1e3], [-370, -1021], [-365, -1028], [-354, -1032], [-342, -1029], [-333, -1025], [-293, -1005], [-236, -978], [-213, -967], [-180, -947], [-151, -927], [-103, -890], [-83, -872], [-27, -810], [61, -700], [99, -655], [136, -618], [177, -594], [195, -581], [212, -565], [226, -543], [235, -523], [238, -512], [242, -487], [246, -459], [248, -444], [254, -431], [289, -370], [393, -209], [410, -178], [429, -132], [615, 508], [636, 573], [640, 596], [641, 610], [638, 625], [630, 638], [618, 649], [602, 657], [593, 666], [586, 676], [581, 692], [584, 720], [597, 766], [602, 790], [603, 818], [600, 833], [595, 841], [588, 849], [498, 921], [439, 965], [388, 998], [356, 1015], [319, 1032], [303, 1032], [287, 1027], [274, 1018], [265, 1004], [261, 991], [260, 976], [265, 962], [273, 948], [286, 938], [306, 925], [350, 901], [372, 889], [391, 874], [402, 862], [409, 851], [411, 837], [408, 808], [405, 796], [398, 773], [370, 705], [353, 641], [343, 596], [334, 550], [309, 401], [303, 374], [300, 365], [296, 357], [286, 343], [278, 335], [270, 328], [254, 317], [235, 310], [225, 308], [190, 304], [165, 302], [140, 304], [128, 305], [117, 308], [95, 316], [84, 321], [66, 333], [55, 342], [45, 352], [38, 362], [21, 390], [1, 433], [-72, 626], [-86, 658], [-102, 690], [-108, 700], [-121, 714], [-130, 720], [-149, 728], [-158, 730], [-176, 730], [-193, 727], [-208, 720], [-232, 704], [-249, 697], [-258, 695], [-268, 694], [-278, 695], [-296, 699], [-305, 702], [-320, 713], [-349, 751], [-361, 772], [-403, 846], [-423, 876], [-431, 885], [-449, 902], [-461, 908], [-475, 911], [-491, 910], [-505, 904], [-525, 892], [-571, 856], [-601, 836], [-610, 828], [-630, 800], [-636, 786], [-640, 768], [-641, 750], [-638, 729], [-614, 663], [-604, 641], [-587, 611], [-562, 576], [-539, 550], [-488, 497], [-460, 472], [-433, 450], [-413, 436], [-381, 418], [-271, 364], [-228, 340], [-205, 325], [-193, 317], [-172, 298], [-161, 288], [-135, 257], [-127, 245], [-116, 226], [-101, 195], [-56, 99], [-43, 67], [-37, 47], [-34, 23], [-35, 10], [-36, -2], [-42, -24], [-63, -75], [-110, -196], [-118, -217], [-126, -248], [-134, -284], [-138, -308], [-146, -373], [-154, -435], [-156, -472], [-155, -484], [-152, -505], [-146, -511], [-138, -514], [-123, -511], [-109, -511], [-98, -514], [-92, -521], [-90, -529], [-99, -552], [-105, -562], [-152, -635], [-248, -803]], "len": 6999, "corners": 23, "bridges": 0, "straight": 720 },
  { "id": "g-it-1922", "name": "Royal Park", "country": "Italy", "env": "forest", "desc": "Flat out between chicanes", "m": 1, "pts": [[-591, 293], [-577, 150], [-553, -148], [-548, -244], [-542, -292], [-536, -323], [-530, -327], [-524, -328], [-509, -326], [-502, -327], [-497, -330], [-493, -336], [-492, -340], [-493, -358], [-496, -370], [-516, -431], [-521, -457], [-523, -482], [-524, -494], [-517, -602], [-512, -648], [-506, -679], [-500, -699], [-487, -732], [-477, -754], [-469, -766], [-453, -789], [-438, -807], [-415, -829], [-391, -849], [-373, -861], [-324, -888], [-302, -897], [-281, -904], [-258, -911], [-233, -917], [-192, -922], [-31, -936], [200, -951], [206, -954], [211, -959], [214, -970], [217, -982], [220, -988], [224, -992], [232, -995], [273, -1002], [298, -1009], [351, -1026], [441, -1059], [487, -1073], [526, -1083], [541, -1083], [555, -1081], [565, -1076], [584, -1064], [596, -1052], [602, -1042], [607, -1030], [612, -992], [618, -918], [630, -833], [632, -796], [631, -771], [629, -762], [625, -755], [619, -750], [598, -736], [566, -718], [489, -678], [313, -581], [292, -567], [258, -543], [129, -434], [2, -320], [-183, -161], [-215, -131], [-221, -124], [-226, -116], [-227, -97], [-224, -75], [-223, -46], [-224, -37], [-228, -25], [-233, -11], [-249, 11], [-262, 25], [-281, 39], [-287, 46], [-292, 55], [-298, 84], [-330, 368], [-373, 800], [-396, 1006], [-398, 1019], [-401, 1032], [-407, 1045], [-416, 1055], [-426, 1065], [-441, 1074], [-456, 1080], [-474, 1083], [-490, 1082], [-504, 1079], [-537, 1065], [-563, 1046], [-580, 1029], [-591, 1013], [-600, 996], [-609, 976], [-617, 954], [-623, 932], [-629, 883], [-632, 735], [-631, 671], [-613, 482], [-592, 304]], "len": 5787, "corners": 13, "bridges": 0, "straight": 978 },
  { "id": "g-gb-1948", "name": "Bomber Field", "country": "United Kingdom", "env": "country", "desc": "An old airfield, all fast sweeps", "m": 1, "pts": [[98, -841], [204, -853], [239, -856], [274, -857], [308, -856], [319, -855], [332, -852], [345, -846], [361, -835], [375, -821], [381, -812], [388, -800], [398, -775], [407, -742], [430, -653], [437, -618], [443, -569], [447, -520], [450, -451], [451, -383], [454, -351], [455, -341], [459, -331], [467, -312], [490, -271], [495, -260], [499, -248], [499, -231], [494, -211], [486, -187], [470, -152], [465, -140], [463, -127], [460, -105], [462, -82], [466, -70], [471, -59], [485, -38], [502, -17], [508, -6], [516, 14], [517, 26], [516, 38], [515, 49], [511, 59], [506, 68], [492, 83], [468, 100], [408, 135], [390, 152], [382, 163], [351, 221], [177, 549], [124, 642], [66, 736], [31, 788], [10, 818], [3, 827], [-14, 842], [-24, 847], [-44, 855], [-55, 857], [-74, 855], [-95, 851], [-113, 843], [-129, 830], [-136, 821], [-142, 810], [-167, 758], [-178, 738], [-197, 708], [-231, 667], [-290, 604], [-324, 557], [-339, 540], [-347, 532], [-363, 521], [-374, 520], [-384, 524], [-394, 533], [-404, 544], [-415, 552], [-425, 556], [-436, 555], [-445, 551], [-457, 539], [-480, 515], [-494, 492], [-504, 468], [-513, 442], [-516, 428], [-516, 417], [-514, 406], [-487, 363], [-453, 314], [-418, 267], [-284, 100], [-226, 26], [-208, 5], [-199, -2], [-190, -7], [-179, -10], [-168, -12], [-150, -13], [-113, -9], [-44, 1], [-9, 4], [18, 0], [42, -6], [74, -25], [94, -39], [122, -62], [178, -110], [207, -132], [217, -138], [228, -144], [240, -145], [249, -141], [257, -134], [262, -126], [267, -114], [270, -102], [277, -64], [281, -52], [286, -41], [293, -29], [304, -22], [315, -21], [328, -27], [337, -37], [342, -48], [360, -100], [366, -123], [368, -134], [371, -157], [372, -181], [370, -193], [365, -204], [254, -325], [204, -378], [152, -429], [107, -470], [62, -510], [15, -549], [-32, -585], [-82, -620], [-133, -652], [-142, -656], [-153, -659], [-175, -659], [-186, -657], [-198, -653], [-209, -646], [-217, -636], [-223, -621], [-226, -609], [-229, -557], [-232, -545], [-237, -529], [-249, -516], [-257, -512], [-275, -506], [-284, -505], [-295, -507], [-305, -511], [-320, -521], [-329, -532], [-336, -546], [-337, -560], [-334, -576], [-294, -668], [-277, -700], [-263, -720], [-235, -752], [-207, -777], [-187, -792], [-176, -799], [-158, -807], [-137, -815], [-112, -821], [-25, -830], [86, -840]], "len": 5889, "corners": 24, "bridges": 0, "straight": 744 },
  { "id": "g-mc-1929", "name": "Harbour Steps", "country": "Monaco", "env": "town", "street": 1, "desc": "Walls, a famous hairpin, no room", "m": 1, "pts": [[152, -398], [150, -411], [153, -423], [161, -440], [168, -451], [228, -529], [316, -649], [328, -652], [343, -648], [353, -640], [360, -627], [363, -590], [369, -578], [383, -560], [394, -543], [402, -524], [406, -519], [413, -517], [421, -519], [428, -525], [429, -534], [425, -542], [415, -549], [398, -567], [385, -588], [380, -597], [380, -606], [386, -619], [400, -627], [422, -632], [455, -645], [473, -649], [482, -649], [492, -644], [496, -629], [498, -604], [497, -578], [487, -494], [476, -437], [464, -390], [449, -349], [433, -320], [414, -291], [375, -244], [352, -219], [334, -204], [313, -191], [269, -167], [198, -133], [165, -119], [115, -101], [78, -92], [29, -82], [-7, -76], [-21, -76], [-32, -72], [-37, -64], [-39, -51], [-42, -43], [-53, -40], [-68, -37], [-85, -47], [-106, -47], [-130, -46], [-155, -43], [-216, -32], [-384, -6], [-392, 2], [-399, 14], [-415, 52], [-424, 76], [-431, 113], [-433, 149], [-432, 188], [-428, 197], [-420, 205], [-403, 217], [-392, 228], [-387, 239], [-376, 316], [-369, 352], [-360, 390], [-360, 398], [-365, 404], [-376, 412], [-387, 417], [-389, 424], [-387, 440], [-379, 464], [-364, 503], [-352, 524], [-340, 543], [-325, 560], [-308, 576], [-290, 586], [-260, 600], [-255, 606], [-250, 614], [-249, 623], [-252, 633], [-261, 638], [-274, 643], [-324, 652], [-339, 652], [-352, 651], [-365, 639], [-366, 627], [-372, 605], [-378, 595], [-394, 577], [-424, 530], [-429, 518], [-449, 458], [-474, 364], [-479, 341], [-488, 277], [-495, 218], [-496, 161], [-492, 91], [-487, 67], [-472, 18], [-470, 6], [-472, -23], [-468, -30], [-458, -35], [-447, -38], [-435, -40], [-415, -41], [-361, -48], [-313, -55], [-291, -61], [-236, -78], [-175, -95], [-142, -101], [-99, -105], [-63, -118], [-17, -141], [26, -159], [59, -167], [132, -177], [144, -180], [164, -187], [176, -194], [196, -209], [203, -216], [216, -233], [221, -242], [224, -252], [226, -262], [227, -272], [222, -301], [210, -333], [204, -342], [189, -354], [159, -382]], "len": 4439, "corners": 24, "bridges": 0, "straight": 300 },
  { "id": "g-jp-1962", "name": "Figure of Eight", "country": "Japan", "env": "hills", "desc": "Crosses over itself on a bridge", "m": 1, "pts": [[696, 36], [916, 297], [966, 362], [972, 371], [976, 381], [983, 408], [983, 425], [981, 437], [974, 464], [970, 476], [964, 488], [956, 502], [945, 512], [935, 517], [918, 521], [902, 521], [893, 518], [885, 515], [876, 509], [869, 502], [860, 491], [846, 468], [811, 406], [799, 386], [785, 367], [761, 343], [753, 337], [729, 330], [708, 328], [686, 329], [664, 326], [654, 322], [646, 318], [632, 305], [627, 298], [621, 284], [617, 272], [606, 222], [598, 201], [593, 191], [588, 183], [580, 175], [573, 169], [556, 159], [546, 156], [537, 153], [514, 151], [489, 152], [477, 151], [453, 147], [437, 139], [421, 127], [414, 118], [409, 109], [402, 91], [398, 74], [398, 58], [405, 33], [422, -12], [430, -37], [430, -54], [428, -66], [421, -83], [412, -98], [403, -105], [393, -111], [357, -130], [320, -146], [303, -151], [278, -155], [239, -155], [228, -155], [209, -150], [171, -134], [159, -127], [137, -113], [119, -97], [89, -65], [57, -29], [27, 8], [0, 44], [-51, 54], [-88, 59], [-125, 61], [-158, 58], [-168, 52], [-171, 41], [-178, 8], [-194, -51], [-203, -100], [-226, -237], [-227, -252], [-223, -283], [-217, -299], [-192, -354], [-186, -372], [-187, -379], [-191, -386], [-198, -390], [-207, -393], [-214, -392], [-223, -386], [-238, -365], [-275, -301], [-305, -256], [-319, -240], [-352, -213], [-373, -202], [-396, -195], [-436, -189], [-473, -188], [-501, -190], [-524, -194], [-571, -208], [-602, -219], [-626, -229], [-650, -241], [-672, -256], [-694, -274], [-713, -292], [-728, -309], [-750, -343], [-766, -377], [-790, -444], [-803, -474], [-812, -491], [-817, -499], [-830, -510], [-846, -518], [-865, -521], [-877, -521], [-900, -519], [-931, -513], [-952, -505], [-961, -499], [-969, -492], [-975, -484], [-979, -476], [-983, -460], [-983, -450], [-982, -440], [-977, -425], [-970, -410], [-944, -383], [-881, -329], [-836, -296], [-785, -263], [-765, -250], [-678, -208], [-636, -192], [-567, -168], [-458, -127], [-401, -108], [-290, -72], [-248, -58], [-179, -31], [-149, -22], [-131, -22], [-121, -23], [-102, -28], [-81, -35], [-48, -49], [-9, -70], [9, -82], [36, -104], [121, -185], [157, -217], [181, -234], [202, -248], [207, -248], [213, -246], [241, -222], [250, -220], [258, -221], [269, -228], [286, -243], [304, -257], [315, -262], [326, -266], [338, -267], [363, -268], [388, -264], [401, -261], [437, -246], [457, -236], [475, -223], [499, -200], [540, -154], [572, -117], [688, 26]], "len": 5800, "corners": 20, "bridges": 1, "straight": 723 },
  { "id": "g-de-1927", "name": "Castle Ring", "country": "Germany", "env": "forest", "desc": "Hairpin, sweeps and a last chicane", "m": 1, "pts": [[398, -523], [187, -308], [78, -199], [60, -183], [5, -142], [-24, -117], [-33, -110], [-44, -104], [-55, -100], [-68, -99], [-76, -103], [-80, -113], [-75, -138], [-69, -159], [-56, -187], [-33, -225], [-29, -235], [-27, -246], [-27, -261], [-32, -276], [-43, -291], [-54, -301], [-68, -308], [-83, -311], [-120, -308], [-145, -303], [-177, -296], [-213, -285], [-232, -273], [-243, -263], [-247, -254], [-247, -239], [-244, -224], [-231, -212], [-214, -207], [-204, -207], [-183, -209], [-167, -208], [-157, -204], [-147, -193], [-145, -180], [-146, -170], [-155, -92], [-180, 40], [-189, 73], [-211, 138], [-241, 233], [-243, 255], [-240, 269], [-234, 281], [-227, 294], [-215, 304], [-197, 315], [-143, 339], [-133, 344], [-122, 353], [-115, 363], [-112, 372], [-112, 382], [-113, 388], [-117, 402], [-129, 414], [-139, 420], [-180, 440], [-247, 478], [-300, 513], [-319, 528], [-335, 542], [-385, 591], [-425, 640], [-454, 682], [-478, 727], [-493, 747], [-505, 760], [-519, 765], [-531, 765], [-544, 761], [-555, 752], [-563, 741], [-566, 728], [-566, 715], [-561, 702], [-551, 692], [-540, 682], [-365, 509], [-356, 499], [-348, 487], [-342, 472], [-337, 454], [-336, 442], [-336, 430], [-340, 408], [-351, 374], [-354, 357], [-355, 342], [-354, 328], [-352, 316], [-340, 270], [-330, 236], [-284, 102], [-235, -44], [-234, -57], [-236, -70], [-244, -85], [-249, -91], [-279, -106], [-350, -131], [-372, -143], [-389, -156], [-396, -162], [-403, -174], [-408, -189], [-409, -199], [-409, -209], [-406, -222], [-398, -237], [-390, -248], [-275, -386], [-219, -461], [-204, -480], [-188, -497], [-171, -513], [-145, -532], [-115, -545], [-93, -552], [-38, -566], [-2, -573], [34, -578], [121, -588], [158, -593], [193, -601], [215, -608], [236, -617], [256, -628], [275, -642], [288, -654], [289, -660], [283, -684], [285, -693], [310, -707], [333, -718], [356, -727], [439, -751], [475, -760], [500, -764], [512, -765], [530, -765], [546, -757], [558, -744], [564, -732], [566, -721], [566, -704], [555, -677], [549, -665], [532, -642], [500, -607], [454, -566], [400, -526]], "len": 5147, "corners": 17, "bridges": 0, "straight": 474 },
  { "id": "g-de-1932", "name": "Pine Stadium", "country": "Germany", "env": "forest", "desc": "Long blast, then a tight stadium", "m": 1, "pts": [[-613, 217], [-673, 96], [-719, 22], [-728, -1], [-731, -12], [-732, -21], [-730, -29], [-720, -53], [-684, -128], [-671, -151], [-649, -180], [-615, -219], [-549, -287], [-480, -373], [-456, -401], [-438, -418], [-420, -433], [-400, -446], [-382, -455], [-372, -457], [-364, -453], [-356, -445], [-346, -430], [-339, -411], [-338, -395], [-338, -373], [-334, -350], [-327, -335], [-318, -325], [-294, -308], [-241, -277], [-207, -259], [-140, -226], [-96, -207], [-55, -193], [-3, -179], [33, -171], [80, -164], [140, -158], [185, -158], [240, -162], [267, -166], [295, -172], [352, -187], [438, -217], [483, -235], [595, -283], [651, -304], [686, -314], [718, -321], [726, -319], [731, -312], [732, -305], [730, -299], [716, -286], [698, -272], [678, -259], [626, -229], [607, -217], [501, -140], [462, -113], [422, -90], [401, -79], [374, -68], [333, -66], [297, -69], [261, -74], [190, -88], [155, -94], [131, -97], [96, -98], [89, -92], [85, -78], [83, -56], [86, -28], [92, -6], [104, 15], [119, 35], [124, 46], [127, 57], [127, 68], [124, 79], [116, 94], [107, 107], [85, 127], [35, 163], [-46, 215], [-147, 283], [-178, 301], [-202, 314], [-216, 319], [-229, 320], [-244, 318], [-256, 315], [-269, 310], [-281, 302], [-294, 291], [-302, 281], [-386, 174], [-411, 147], [-428, 130], [-447, 113], [-458, 108], [-470, 107], [-481, 108], [-491, 113], [-499, 121], [-506, 130], [-509, 141], [-509, 153], [-505, 177], [-499, 199], [-491, 220], [-481, 240], [-474, 251], [-462, 261], [-450, 267], [-424, 277], [-412, 283], [-402, 292], [-378, 322], [-365, 341], [-354, 363], [-352, 372], [-353, 381], [-355, 391], [-363, 401], [-404, 433], [-432, 451], [-440, 455], [-452, 457], [-464, 457], [-479, 454], [-492, 445], [-504, 433], [-510, 426], [-520, 410], [-547, 359], [-608, 228]], "len": 4571, "corners": 15, "bridges": 0, "straight": 531 },
  { "id": "g-nl-1948", "name": "Dune Run", "country": "Netherlands", "env": "coast", "desc": "Narrow and quick through the dunes", "m": 1, "pts": [[-369, -36], [-259, -298], [-240, -354], [-230, -375], [-218, -395], [-208, -405], [-196, -411], [-182, -413], [-169, -410], [-157, -402], [-148, -392], [-144, -379], [-143, -365], [-146, -355], [-155, -337], [-182, -274], [-198, -227], [-201, -214], [-205, -187], [-206, -173], [-203, -148], [-203, -135], [-207, -120], [-216, -109], [-224, -102], [-233, -95], [-292, -74], [-302, -69], [-315, -59], [-318, -44], [-319, -31], [-313, -18], [-304, -9], [-291, -4], [-282, -3], [-261, -6], [-237, -13], [-203, -26], [-180, -34], [-147, -40], [-112, -43], [-89, -42], [-56, -39], [-36, -35], [-13, -28], [11, -23], [45, -18], [56, -18], [94, -26], [109, -30], [120, -35], [143, -47], [183, -74], [201, -83], [223, -90], [245, -95], [267, -97], [363, -94], [386, -92], [422, -84], [434, -79], [444, -73], [460, -60], [476, -37], [481, -28], [486, -9], [487, 1], [487, 21], [483, 41], [480, 51], [474, 62], [461, 83], [426, 129], [401, 168], [396, 179], [392, 191], [381, 228], [376, 239], [370, 248], [361, 255], [351, 259], [329, 263], [317, 264], [294, 263], [267, 259], [239, 249], [219, 240], [189, 221], [169, 204], [161, 193], [158, 181], [160, 168], [165, 159], [172, 151], [188, 141], [212, 132], [267, 123], [305, 112], [329, 102], [340, 96], [349, 88], [354, 80], [357, 72], [358, 62], [358, 53], [355, 44], [351, 35], [344, 26], [335, 19], [320, 13], [309, 10], [287, 7], [208, 3], [174, 4], [139, 6], [80, 14], [44, 22], [9, 32], [-58, 54], [-117, 77], [-128, 83], [-166, 105], [-180, 110], [-189, 109], [-199, 96], [-208, 78], [-222, 69], [-239, 69], [-248, 71], [-256, 76], [-265, 88], [-269, 101], [-268, 115], [-240, 254], [-232, 300], [-228, 335], [-226, 361], [-231, 376], [-237, 389], [-244, 397], [-251, 403], [-260, 408], [-277, 412], [-301, 414], [-364, 412], [-386, 409], [-417, 398], [-435, 388], [-451, 374], [-467, 353], [-477, 335], [-482, 323], [-485, 311], [-488, 289], [-487, 266], [-486, 254], [-476, 218], [-464, 184], [-438, 118], [-374, -23]], "len": 4254, "corners": 16, "bridges": 0, "straight": 642 },
  { "id": "g-br-1940", "name": "Two Lakes", "country": "Brazil", "env": "hills", "desc": "Short, busy and backwards", "m": 1, "pts": [[-269, 228], [-203, 479], [-191, 504], [-183, 514], [-176, 520], [-165, 524], [-155, 524], [-143, 522], [-138, 519], [-128, 511], [-101, 482], [-94, 477], [-85, 473], [-75, 473], [-62, 477], [-33, 495], [-11, 504], [6, 508], [36, 511], [57, 509], [83, 502], [102, 493], [120, 481], [136, 466], [143, 458], [155, 442], [167, 418], [183, 375], [202, 306], [265, 57], [329, -183], [333, -205], [332, -216], [329, -224], [323, -233], [312, -241], [299, -246], [289, -249], [234, -260], [201, -264], [170, -261], [154, -256], [127, -240], [114, -229], [101, -215], [47, -145], [-37, -27], [-91, 46], [-107, 64], [-117, 70], [-131, 75], [-147, 77], [-170, 77], [-185, 74], [-198, 70], [-219, 60], [-228, 55], [-237, 46], [-244, 38], [-250, 26], [-257, -2], [-267, -49], [-271, -75], [-272, -92], [-272, -109], [-268, -122], [-262, -128], [-251, -132], [-244, -133], [-227, -128], [-204, -110], [-188, -102], [-173, -100], [-165, -101], [-155, -105], [-142, -115], [-135, -126], [-131, -137], [-130, -147], [-132, -158], [-136, -167], [-146, -181], [-195, -230], [-209, -247], [-214, -256], [-222, -278], [-231, -322], [-233, -337], [-232, -349], [-227, -357], [-223, -362], [-211, -366], [-204, -365], [-196, -361], [-187, -355], [-179, -347], [-158, -318], [-133, -290], [-119, -277], [-106, -268], [-95, -263], [-86, -260], [-63, -257], [-51, -257], [-31, -260], [-16, -265], [-1, -274], [15, -287], [24, -298], [40, -321], [87, -398], [114, -439], [121, -455], [122, -463], [120, -470], [116, -477], [109, -484], [101, -489], [31, -516], [9, -522], [-3, -524], [-15, -523], [-74, -513], [-97, -508], [-113, -502], [-172, -476], [-197, -463], [-211, -453], [-237, -430], [-247, -418], [-256, -404], [-268, -376], [-275, -353], [-288, -302], [-294, -277], [-301, -230], [-330, -117], [-333, -98], [-333, -52], [-328, -19], [-272, 216]], "len": 4301, "corners": 18, "bridges": 0, "straight": 573 },
  { "id": "g-br-1977", "name": "Lagoon Park", "country": "Brazil", "env": "coast", "desc": "Hot, flat and hard on brakes", "m": 1, "pts": [[-67, -260], [102, -262], [138, -261], [196, -256], [207, -254], [220, -249], [232, -242], [241, -235], [255, -218], [262, -207], [268, -195], [272, -182], [275, -169], [275, -154], [273, -125], [269, -111], [261, -99], [242, -78], [233, -69], [221, -64], [208, -60], [183, -58], [158, -60], [109, -66], [85, -67], [73, -65], [50, -59], [39, -54], [25, -41], [15, -26], [12, -17], [4, 29], [2, 54], [1, 79], [3, 116], [7, 140], [13, 161], [16, 171], [26, 185], [38, 197], [49, 204], [60, 209], [70, 211], [91, 214], [119, 213], [129, 209], [189, 173], [231, 146], [271, 116], [299, 92], [317, 75], [361, 29], [369, 23], [375, 15], [378, -8], [379, -33], [370, -109], [369, -134], [373, -158], [380, -179], [384, -188], [395, -195], [407, -199], [421, -202], [436, -202], [448, -199], [470, -188], [493, -180], [505, -178], [517, -178], [527, -184], [536, -193], [542, -201], [546, -211], [549, -220], [551, -234], [549, -248], [542, -260], [534, -272], [524, -281], [512, -289], [503, -293], [460, -307], [413, -318], [307, -334], [248, -341], [176, -346], [104, -347], [-173, -341], [-320, -348], [-369, -348], [-405, -345], [-441, -339], [-483, -326], [-505, -315], [-516, -307], [-526, -297], [-533, -285], [-539, -273], [-547, -248], [-549, -236], [-548, -202], [-545, -179], [-543, -168], [-538, -158], [-525, -137], [-518, -127], [-509, -118], [-489, -102], [-478, -95], [-467, -91], [-435, -83], [-381, -71], [-372, -66], [-361, -56], [-354, -46], [-349, -36], [-347, -19], [-348, -9], [-355, 36], [-372, 116], [-377, 150], [-378, 175], [-378, 185], [-370, 207], [-357, 230], [-326, 255], [-280, 296], [-261, 311], [-241, 325], [-219, 335], [-204, 341], [-187, 341], [-178, 340], [-168, 337], [-159, 332], [-152, 326], [-143, 317], [-136, 306], [-119, 242], [-108, 181], [-104, 144], [-102, 107], [-102, 70], [-104, 46], [-109, 10], [-115, -14], [-122, -37], [-132, -64], [-144, -75], [-152, -80], [-183, -94], [-206, -101], [-242, -107], [-329, -114], [-354, -117], [-389, -125], [-410, -133], [-431, -144], [-449, -157], [-456, -164], [-462, -173], [-466, -183], [-469, -192], [-470, -202], [-468, -213], [-459, -232], [-454, -240], [-446, -248], [-438, -253], [-426, -258], [-390, -266], [-367, -270], [-320, -274], [-272, -274], [-224, -271], [-127, -262], [-79, -260]], "len": 5047, "corners": 24, "bridges": 0, "straight": 780 },
  { "id": "g-ar-1952", "name": "Pampas Park", "country": "Argentina", "env": "country", "desc": "A tight infield and one big straight", "m": 1, "pts": [[-56, -81], [43, -231], [98, -310], [125, -350], [133, -358], [142, -366], [157, -374], [168, -374], [178, -371], [188, -365], [197, -356], [205, -346], [210, -335], [213, -326], [217, -293], [219, -256], [216, -232], [212, -210], [209, -200], [202, -187], [177, -157], [159, -140], [102, -93], [85, -76], [77, -67], [65, -47], [60, -36], [55, -21], [53, -9], [56, 3], [64, 14], [71, 19], [80, 23], [93, 26], [119, 22], [156, 12], [191, -1], [214, -12], [245, -32], [264, -48], [287, -73], [293, -81], [298, -94], [301, -105], [302, -116], [302, -129], [299, -141], [285, -172], [282, -182], [280, -191], [277, -219], [277, -243], [280, -267], [286, -290], [290, -302], [295, -313], [301, -322], [308, -329], [316, -336], [329, -342], [343, -345], [357, -347], [371, -345], [383, -341], [395, -335], [406, -326], [415, -317], [421, -307], [425, -297], [427, -287], [420, -99], [416, -37], [409, 35], [403, 71], [395, 106], [386, 141], [371, 184], [367, 193], [356, 213], [340, 233], [331, 244], [322, 251], [304, 264], [285, 274], [254, 287], [231, 295], [207, 302], [182, 308], [157, 312], [132, 314], [107, 314], [60, 309], [50, 307], [40, 299], [32, 283], [33, 274], [36, 264], [46, 252], [61, 246], [73, 243], [109, 242], [120, 240], [131, 237], [144, 230], [161, 213], [174, 204], [192, 201], [229, 200], [241, 197], [250, 193], [258, 188], [265, 181], [270, 173], [277, 156], [283, 133], [285, 110], [285, 98], [282, 75], [277, 58], [268, 45], [256, 37], [241, 34], [201, 36], [165, 41], [141, 47], [106, 60], [83, 70], [49, 87], [18, 108], [-2, 123], [-29, 148], [-46, 166], [-69, 197], [-71, 209], [-65, 220], [-53, 232], [-35, 243], [-29, 255], [-31, 264], [-44, 283], [-62, 303], [-87, 327], [-99, 332], [-169, 353], [-217, 364], [-253, 370], [-301, 376], [-338, 377], [-374, 376], [-413, 372], [-423, 359], [-426, 350], [-427, 340], [-421, 323], [-409, 312], [-397, 303], [-384, 297], [-370, 296], [-356, 307], [-345, 308], [-330, 304], [-316, 294], [-306, 285], [-291, 267], [-277, 249], [-210, 153], [-63, -71]], "len": 4337, "corners": 16, "bridges": 0, "straight": 753 },
  { "id": "g-at-1969", "name": "Alpine Bowl", "country": "Austria", "env": "hills", "desc": "Few corners, all of them matter", "m": 1, "pts": [[210, 312], [100, 342], [11, 371], [-23, 381], [-69, 391], [-107, 395], [-117, 386], [-123, 376], [-133, 354], [-147, 333], [-186, 283], [-236, 213], [-269, 162], [-306, 101], [-329, 61], [-345, 28], [-409, -113], [-421, -134], [-435, -157], [-449, -178], [-464, -195], [-502, -238], [-559, -293], [-595, -325], [-612, -341], [-620, -350], [-630, -369], [-629, -378], [-621, -383], [-582, -389], [-538, -393], [-472, -395], [-427, -393], [-384, -389], [-346, -383], [-285, -372], [-166, -348], [-80, -335], [-43, -331], [-19, -329], [64, -332], [100, -331], [134, -326], [161, -318], [170, -307], [174, -296], [173, -283], [168, -272], [162, -263], [134, -227], [116, -211], [97, -197], [65, -182], [27, -172], [1, -169], [-13, -169], [-64, -175], [-155, -195], [-178, -198], [-201, -197], [-223, -195], [-240, -188], [-256, -178], [-269, -164], [-274, -156], [-280, -138], [-282, -129], [-283, -112], [-280, -93], [-261, -47], [-245, -14], [-233, 7], [-220, 27], [-205, 46], [-185, 69], [-175, 77], [-164, 82], [-152, 86], [-140, 88], [-128, 88], [-117, 86], [-105, 82], [-93, 76], [-78, 64], [-41, 18], [-33, 11], [-15, -2], [7, -14], [27, -22], [47, -28], [80, -34], [115, -38], [151, -40], [306, -37], [449, -42], [519, -42], [529, -42], [539, -39], [549, -35], [558, -29], [565, -23], [578, -7], [593, 26], [606, 61], [619, 109], [630, 158], [627, 167], [623, 174], [608, 186], [574, 204], [542, 219], [520, 227], [463, 245], [405, 262], [221, 309]], "len": 4315, "corners": 9, "bridges": 0, "straight": 624 },
  { "id": "g-hu-1986", "name": "Goulash Bowl", "country": "Hungary", "env": "hills", "desc": "Corner after corner, nowhere to pass", "m": 1, "pts": [[-270, 307], [-470, 147], [-513, 119], [-522, 111], [-530, 101], [-535, 92], [-538, 83], [-537, 73], [-533, 66], [-528, 60], [-520, 57], [-509, 55], [-458, 55], [-436, 58], [-416, 61], [-377, 73], [-358, 81], [-347, 87], [-309, 113], [-280, 136], [-206, 200], [-176, 222], [-155, 234], [-143, 240], [-131, 243], [-120, 243], [-100, 236], [-92, 230], [-85, 223], [-81, 216], [-77, 206], [-76, 193], [-76, 186], [-87, 156], [-99, 136], [-119, 107], [-130, 87], [-134, 72], [-135, 61], [-129, 38], [-111, -4], [-73, -76], [-9, -207], [24, -270], [42, -298], [55, -315], [79, -343], [87, -359], [88, -368], [85, -378], [58, -467], [47, -512], [43, -546], [44, -558], [47, -570], [52, -580], [61, -589], [72, -597], [83, -603], [94, -605], [108, -605], [121, -601], [137, -595], [168, -574], [192, -557], [200, -551], [229, -521], [267, -487], [284, -468], [299, -449], [309, -429], [311, -422], [310, -415], [306, -408], [293, -396], [291, -391], [291, -381], [309, -300], [320, -265], [331, -238], [341, -226], [348, -221], [371, -215], [423, -209], [436, -206], [449, -201], [465, -189], [471, -179], [476, -160], [476, -148], [465, -86], [459, -48], [457, -13], [458, 9], [462, 22], [472, 45], [484, 66], [519, 114], [530, 135], [536, 150], [538, 171], [535, 192], [530, 201], [501, 237], [414, 332], [317, 443], [294, 472], [284, 480], [276, 485], [269, 486], [262, 485], [255, 481], [232, 457], [200, 419], [183, 401], [153, 373], [133, 357], [122, 350], [104, 341], [93, 340], [84, 341], [72, 347], [64, 355], [56, 372], [55, 382], [56, 393], [60, 402], [74, 419], [90, 435], [148, 475], [175, 498], [184, 507], [189, 516], [193, 528], [195, 543], [194, 556], [184, 579], [176, 588], [162, 597], [147, 603], [132, 605], [115, 603], [101, 597], [67, 574], [9, 532], [-47, 488], [-260, 314]], "len": 4374, "corners": 15, "bridges": 0, "straight": 711 },
  { "id": "g-es-1991", "name": "Montana Catalana", "country": "Spain", "env": "country", "desc": "A bit of everything", "m": 1, "pts": [[277, -62], [5, 366], [-82, 507], [-97, 525], [-104, 532], [-111, 535], [-122, 536], [-132, 535], [-140, 533], [-173, 513], [-181, 509], [-196, 506], [-208, 506], [-225, 510], [-234, 516], [-255, 531], [-285, 555], [-306, 569], [-316, 574], [-340, 582], [-353, 584], [-377, 584], [-391, 582], [-413, 574], [-420, 570], [-436, 557], [-450, 543], [-456, 535], [-462, 527], [-471, 508], [-477, 488], [-481, 447], [-479, 428], [-473, 398], [-461, 363], [-452, 343], [-429, 307], [-382, 220], [-363, 188], [-350, 168], [-334, 149], [-310, 124], [-300, 118], [-290, 115], [-280, 114], [-268, 115], [-258, 118], [-247, 124], [-234, 135], [-225, 144], [-219, 154], [-215, 164], [-212, 179], [-211, 191], [-211, 216], [-215, 232], [-222, 248], [-234, 271], [-247, 292], [-291, 349], [-305, 369], [-316, 390], [-321, 400], [-327, 421], [-327, 430], [-325, 439], [-321, 446], [-316, 452], [-309, 457], [-293, 461], [-282, 459], [-207, 429], [-162, 408], [-122, 384], [-103, 370], [-84, 352], [-63, 326], [-35, 285], [-17, 252], [-11, 239], [-8, 231], [-11, 217], [-18, 204], [-28, 195], [-53, 180], [-66, 169], [-74, 161], [-81, 150], [-91, 132], [-119, 63], [-146, 7], [-155, -16], [-161, -44], [-161, -60], [-157, -84], [-143, -107], [-131, -120], [-89, -151], [-38, -183], [5, -206], [49, -227], [205, -296], [260, -322], [329, -359], [337, -367], [341, -375], [342, -385], [339, -396], [334, -405], [316, -420], [299, -427], [288, -430], [260, -432], [248, -431], [234, -428], [224, -424], [201, -411], [183, -395], [164, -382], [152, -376], [142, -375], [132, -375], [120, -377], [107, -384], [95, -394], [88, -405], [83, -417], [81, -436], [82, -445], [84, -454], [91, -467], [111, -485], [139, -509], [215, -570], [228, -577], [240, -581], [256, -584], [272, -584], [287, -581], [299, -576], [311, -569], [374, -527], [420, -500], [452, -478], [460, -470], [467, -460], [473, -449], [478, -434], [480, -421], [481, -401], [478, -384], [474, -374], [446, -324], [422, -283], [396, -242], [283, -73]], "len": 4651, "corners": 22, "bridges": 0, "straight": 675 },
  { "id": "g-es-2026", "name": "Capital Fair", "country": "Spain", "env": "town", "street": 1, "desc": "Half street, half banked bowl", "m": 1, "pts": [[152, 814], [128, 817], [55, 823], [30, 826], [-4, 833], [-27, 842], [-48, 854], [-52, 863], [-48, 886], [-50, 897], [-56, 903], [-65, 907], [-86, 909], [-122, 915], [-143, 914], [-153, 913], [-167, 909], [-180, 904], [-192, 897], [-202, 889], [-235, 853], [-257, 825], [-277, 796], [-295, 765], [-352, 659], [-371, 629], [-419, 559], [-437, 528], [-461, 482], [-477, 448], [-485, 427], [-499, 381], [-508, 334], [-512, 290], [-510, 253], [-505, 200], [-499, 174], [-494, 162], [-484, 137], [-472, 116], [-457, 96], [-457, 87], [-468, 81], [-477, 72], [-476, 62], [-468, 51], [-464, 39], [-464, 26], [-469, 2], [-483, -42], [-490, -62], [-495, -71], [-520, -106], [-531, -139], [-544, -195], [-553, -226], [-558, -235], [-571, -249], [-572, -259], [-540, -283], [-534, -291], [-530, -301], [-530, -318], [-537, -339], [-542, -351], [-564, -384], [-568, -396], [-572, -423], [-573, -447], [-572, -541], [-571, -552], [-568, -562], [-563, -571], [-556, -579], [-548, -587], [-507, -616], [-498, -625], [-491, -636], [-486, -649], [-485, -663], [-487, -677], [-494, -706], [-521, -761], [-528, -784], [-532, -814], [-531, -834], [-529, -844], [-526, -853], [-516, -871], [-504, -888], [-496, -895], [-487, -901], [-477, -906], [-456, -912], [-434, -915], [-410, -915], [-399, -913], [-387, -908], [-375, -902], [-347, -882], [-332, -866], [-317, -845], [-312, -833], [-308, -820], [-307, -807], [-306, -782], [-308, -758], [-317, -733], [-328, -709], [-353, -668], [-367, -649], [-389, -622], [-442, -560], [-485, -503], [-497, -484], [-503, -473], [-512, -449], [-511, -439], [-508, -430], [-498, -419], [-476, -401], [-423, -366], [-402, -350], [-392, -342], [-383, -332], [-375, -322], [-370, -311], [-366, -300], [-361, -276], [-361, -252], [-364, -202], [-364, -190], [-362, -167], [-360, -156], [-354, -143], [-336, -113], [-321, -94], [-312, -84], [-299, -75], [-286, -68], [-266, -61], [-244, -56], [-206, -50], [-167, -49], [-142, -52], [-130, -55], [-106, -64], [-70, -83], [-58, -86], [-48, -77], [-34, -59], [20, 29], [51, 90], [58, 98], [68, 106], [80, 112], [90, 115], [112, 116], [124, 115], [170, 106], [208, 105], [220, 106], [234, 109], [248, 113], [260, 119], [269, 127], [278, 136], [286, 145], [293, 157], [308, 191], [319, 225], [324, 248], [330, 284], [339, 382], [346, 439], [348, 449], [353, 464], [370, 466], [381, 458], [393, 448], [420, 441], [459, 428], [471, 425], [483, 425], [494, 427], [504, 433], [512, 442], [519, 453], [523, 465], [531, 505], [548, 575], [565, 659], [572, 710], [572, 724], [565, 734], [556, 742], [544, 746], [461, 762], [366, 779], [164, 812]], "len": 5453, "corners": 32, "bridges": 0, "straight": 666 },
  { "id": "g-fr-1960", "name": "Loire Copy", "country": "France", "env": "country", "desc": "Smooth, wide and full of tricks", "m": 1, "pts": [[-72, -35], [-41, -57], [21, -99], [50, -122], [67, -140], [75, -149], [88, -169], [94, -179], [99, -196], [101, -207], [101, -252], [103, -289], [103, -313], [100, -325], [95, -337], [81, -365], [77, -376], [74, -398], [74, -409], [75, -420], [77, -431], [81, -443], [87, -455], [93, -465], [108, -481], [131, -497], [142, -502], [153, -506], [165, -508], [188, -509], [198, -508], [211, -505], [222, -500], [231, -495], [240, -489], [253, -477], [267, -455], [283, -425], [310, -362], [318, -341], [327, -308], [334, -259], [340, -199], [344, -139], [346, -67], [346, -4], [344, 33], [341, 59], [314, 207], [303, 255], [291, 303], [276, 349], [257, 394], [240, 425], [230, 427], [224, 422], [216, 402], [213, 390], [207, 354], [205, 318], [206, 294], [209, 270], [228, 170], [231, 135], [229, 87], [218, -22], [217, -58], [219, -82], [223, -102], [230, -111], [249, -129], [258, -142], [263, -153], [266, -164], [268, -184], [269, -197], [267, -224], [263, -257], [251, -310], [244, -331], [231, -351], [224, -359], [215, -366], [206, -370], [197, -372], [185, -372], [174, -368], [164, -357], [157, -347], [158, -332], [162, -319], [168, -308], [182, -288], [188, -275], [193, -253], [194, -240], [194, -227], [188, -202], [169, -141], [163, -119], [158, -88], [156, -65], [155, -41], [158, -5], [172, 92], [175, 128], [176, 163], [173, 186], [169, 208], [165, 219], [156, 241], [150, 251], [123, 275], [117, 285], [113, 295], [111, 305], [112, 357], [115, 382], [118, 393], [125, 416], [142, 451], [147, 463], [151, 474], [151, 485], [148, 496], [145, 503], [137, 507], [126, 509], [116, 508], [107, 506], [88, 499], [78, 493], [52, 472], [29, 450], [-36, 372], [-74, 328], [-114, 288], [-143, 266], [-165, 253], [-202, 237], [-226, 231], [-290, 220], [-313, 213], [-324, 207], [-333, 201], [-346, 187], [-346, 178], [-343, 167], [-314, 126], [-305, 116], [-296, 108], [-284, 101], [-268, 112], [-260, 114], [-248, 107], [-236, 97], [-181, 54], [-81, -28]], "len": 4397, "corners": 18, "bridges": 0, "straight": 711 },
  { "id": "g-fr-1969", "name": "Mistral Plain", "country": "France", "env": "coast", "desc": "One long windy straight", "m": 1, "pts": [[-35, 26], [-111, -32], [-189, -90], [-289, -167], [-317, -187], [-329, -191], [-342, -192], [-354, -192], [-364, -190], [-373, -187], [-381, -180], [-396, -161], [-403, -154], [-414, -147], [-425, -143], [-437, -142], [-449, -143], [-476, -154], [-531, -186], [-542, -193], [-550, -201], [-583, -235], [-611, -255], [-646, -283], [-693, -315], [-729, -334], [-801, -364], [-886, -412], [-910, -431], [-913, -438], [-915, -444], [-915, -451], [-909, -485], [-911, -498], [-919, -514], [-933, -528], [-944, -532], [-957, -534], [-971, -534], [-982, -533], [-1004, -528], [-1029, -526], [-1036, -528], [-1040, -532], [-1042, -538], [-1042, -542], [-1039, -551], [-1025, -596], [-1014, -625], [-1002, -637], [-994, -641], [-984, -645], [-975, -646], [-966, -645], [-953, -641], [-938, -635], [-925, -627], [-895, -602], [-887, -594], [-872, -572], [-861, -553], [-855, -542], [-838, -499], [-834, -491], [-825, -480], [-818, -474], [-799, -465], [-446, -335], [68, -144], [142, -114], [173, -106], [181, -108], [197, -121], [214, -137], [228, -149], [236, -153], [253, -151], [263, -146], [269, -139], [277, -131], [288, -111], [295, -101], [302, -93], [376, -40], [419, -15], [466, 5], [732, 103], [912, 170], [955, 188], [966, 194], [978, 202], [991, 212], [1003, 225], [1013, 237], [1022, 249], [1028, 260], [1038, 290], [1041, 312], [1043, 462], [1043, 511], [1041, 557], [1037, 579], [1026, 601], [1011, 619], [1002, 626], [993, 632], [967, 642], [953, 646], [939, 646], [926, 645], [911, 640], [896, 633], [881, 623], [871, 614], [862, 604], [858, 596], [854, 587], [853, 578], [857, 559], [869, 533], [879, 515], [901, 480], [948, 420], [961, 401], [968, 389], [972, 377], [975, 365], [975, 349], [973, 336], [967, 319], [961, 311], [952, 303], [942, 297], [931, 295], [921, 296], [911, 299], [879, 317], [859, 326], [825, 338], [803, 343], [780, 346], [766, 347], [725, 344], [677, 332], [654, 322], [631, 309], [620, 301], [600, 285], [561, 245], [549, 238], [534, 233], [517, 232], [502, 233], [488, 237], [474, 244], [463, 254], [449, 272], [446, 279], [444, 293], [444, 345], [441, 364], [437, 368], [432, 372], [424, 372], [406, 365], [395, 359], [375, 346], [357, 331], [312, 290], [293, 275], [-26, 33]], "len": 5830, "corners": 23, "bridges": 0, "straight": 996 },
  { "id": "g-it-1914", "name": "Tuscan Rollers", "country": "Italy", "env": "hills", "desc": "Fast left-rights over the hills", "m": 1, "pts": [[-5, -20], [40, -118], [67, -171], [155, -320], [183, -371], [198, -404], [227, -471], [263, -573], [272, -595], [288, -624], [293, -632], [303, -640], [313, -648], [323, -651], [334, -651], [352, -648], [366, -639], [377, -627], [384, -612], [386, -597], [382, -561], [366, -475], [364, -451], [366, -442], [372, -430], [381, -421], [393, -413], [427, -394], [437, -388], [446, -380], [455, -367], [460, -352], [462, -338], [462, -325], [456, -309], [452, -301], [427, -262], [399, -223], [340, -146], [312, -107], [288, -66], [272, -34], [264, -12], [263, -2], [264, 6], [266, 15], [271, 29], [286, 58], [293, 81], [293, 93], [291, 105], [287, 115], [276, 134], [204, 231], [174, 269], [134, 315], [117, 332], [91, 355], [82, 362], [63, 369], [42, 369], [-14, 367], [-26, 367], [-48, 370], [-68, 378], [-84, 388], [-95, 398], [-105, 411], [-114, 427], [-133, 477], [-171, 583], [-175, 592], [-186, 609], [-197, 622], [-204, 628], [-226, 643], [-246, 649], [-264, 651], [-283, 650], [-296, 648], [-321, 642], [-335, 637], [-358, 626], [-381, 615], [-428, 587], [-442, 572], [-451, 558], [-459, 541], [-461, 531], [-462, 521], [-462, 506], [-461, 491], [-452, 416], [-444, 368], [-435, 320], [-427, 284], [-418, 249], [-407, 216], [-400, 203], [-389, 195], [-379, 190], [-349, 186], [-313, 187], [-290, 184], [-279, 180], [-269, 172], [-262, 165], [-256, 157], [-241, 116], [-227, 70], [-191, -67], [-175, -124], [-159, -172], [-148, -187], [-137, -199], [-124, -206], [-110, -210], [-95, -210], [-86, -208], [-77, -206], [-68, -201], [-60, -195], [-54, -188], [-49, -181], [-43, -167], [-40, -147], [-42, -130], [-51, -108], [-62, -89], [-75, -71], [-82, -62], [-115, -26], [-122, -16], [-133, 4], [-136, 15], [-137, 28], [-136, 79], [-137, 92], [-140, 102], [-145, 112], [-171, 151], [-193, 181], [-225, 218], [-298, 301], [-336, 349], [-356, 379], [-368, 400], [-379, 421], [-395, 458], [-398, 482], [-397, 494], [-393, 508], [-388, 517], [-382, 526], [-369, 538], [-359, 545], [-348, 549], [-332, 551], [-320, 551], [-308, 549], [-287, 541], [-269, 528], [-249, 509], [-236, 489], [-212, 447], [-197, 415], [-160, 326], [-9, -10]], "len": 5244, "corners": 21, "bridges": 0, "straight": 1143 },
  { "id": "g-it-1953", "name": "Old River", "country": "Italy", "env": "country", "desc": "Narrow, historic, unforgiving", "m": 1, "pts": [[248, -363], [203, -365], [167, -370], [131, -378], [59, -398], [23, -406], [-37, -413], [-62, -415], [-94, -416], [-140, -415], [-188, -412], [-235, -408], [-282, -402], [-366, -390], [-389, -385], [-412, -377], [-435, -363], [-441, -356], [-447, -326], [-451, -315], [-457, -305], [-480, -290], [-536, -266], [-547, -261], [-557, -255], [-566, -247], [-588, -222], [-610, -193], [-624, -173], [-642, -141], [-669, -86], [-691, -28], [-712, 43], [-729, 116], [-738, 162], [-737, 174], [-735, 186], [-723, 222], [-721, 234], [-721, 243], [-726, 255], [-732, 262], [-740, 272], [-757, 289], [-786, 311], [-848, 352], [-867, 367], [-894, 391], [-910, 409], [-922, 428], [-923, 439], [-921, 450], [-914, 464], [-906, 471], [-896, 474], [-856, 473], [-809, 468], [-631, 441], [-595, 437], [-550, 433], [-512, 435], [-476, 439], [-338, 465], [-321, 461], [-309, 455], [-300, 448], [-292, 440], [-286, 430], [-266, 390], [-258, 370], [-251, 348], [-248, 335], [-244, 311], [-243, 290], [-250, 247], [-256, 222], [-274, 162], [-282, 126], [-284, 101], [-284, 78], [-279, 66], [-272, 55], [-258, 33], [-239, -1], [-230, -10], [-222, -14], [-211, -15], [-184, -2], [-163, 5], [-139, 8], [-103, 9], [-67, 8], [-30, 5], [79, -10], [115, -14], [163, -17], [198, -15], [221, -12], [244, -8], [277, 4], [283, 6], [292, 30], [297, 32], [318, 32], [330, 31], [354, 25], [377, 17], [400, 6], [498, -49], [530, -69], [550, -83], [569, -98], [594, -120], [658, -183], [709, -236], [736, -261], [755, -275], [765, -282], [798, -297], [858, -318], [882, -328], [903, -340], [922, -357], [923, -372], [918, -395], [910, -420], [898, -443], [891, -454], [883, -463], [874, -470], [864, -473], [851, -474], [828, -468], [771, -448], [682, -412], [588, -376], [563, -369], [530, -363], [481, -357], [432, -356], [383, -357], [260, -363]], "len": 4918, "corners": 13, "bridges": 0, "straight": 447 },
  { "id": "g-pt-1972", "name": "Atlantic Bend", "country": "Portugal", "env": "coast", "desc": "A long last corner onto the straight", "m": 1, "pts": [[65, 163], [51, 196], [38, 230], [-13, 382], [-36, 438], [-58, 480], [-77, 510], [-98, 538], [-122, 563], [-135, 566], [-146, 563], [-157, 555], [-164, 547], [-170, 537], [-186, 506], [-193, 496], [-201, 487], [-229, 462], [-304, 404], [-323, 382], [-327, 370], [-325, 353], [-321, 330], [-299, 264], [-280, 197], [-271, 176], [-256, 155], [-242, 149], [-225, 151], [-210, 160], [-200, 174], [-198, 183], [-197, 192], [-197, 203], [-203, 238], [-222, 298], [-225, 310], [-227, 323], [-227, 335], [-223, 361], [-214, 374], [-200, 382], [-188, 384], [-170, 382], [-156, 373], [-147, 359], [-136, 322], [-128, 286], [-117, 201], [-110, 164], [-101, 129], [-89, 96], [-42, 38], [90, -104], [122, -140], [144, -168], [172, -207], [191, -237], [208, -268], [224, -304], [224, -316], [221, -328], [211, -342], [202, -350], [193, -354], [185, -357], [167, -360], [149, -360], [134, -357], [118, -349], [86, -324], [69, -307], [54, -288], [26, -248], [-32, -153], [-54, -123], [-69, -105], [-96, -81], [-126, -61], [-142, -58], [-153, -59], [-167, -63], [-176, -70], [-187, -81], [-194, -96], [-202, -125], [-211, -161], [-220, -221], [-224, -258], [-225, -294], [-225, -345], [-222, -358], [-217, -372], [-211, -380], [-203, -387], [-193, -394], [-171, -406], [-147, -415], [-86, -435], [-62, -442], [-38, -444], [-16, -442], [-3, -440], [34, -426], [46, -424], [64, -423], [79, -430], [86, -438], [96, -458], [109, -502], [121, -522], [128, -532], [139, -541], [151, -549], [172, -561], [183, -564], [205, -566], [218, -565], [242, -559], [261, -550], [274, -542], [286, -533], [296, -522], [312, -501], [317, -490], [321, -480], [326, -449], [326, -423], [323, -409], [319, -395], [282, -304], [239, -205], [199, -119], [70, 152]], "len": 4355, "corners": 18, "bridges": 0, "straight": 897 },
  { "id": "g-pt-2008", "name": "Rollercoaster Bay", "country": "Portugal", "env": "hills", "desc": "Blind corners everywhere", "m": 1, "pts": [[-231, -93], [-320, -397], [-336, -446], [-339, -458], [-341, -479], [-337, -488], [-327, -497], [-296, -518], [-230, -568], [-219, -574], [-206, -578], [-146, -573], [-110, -567], [-88, -559], [-77, -553], [-68, -546], [-61, -540], [-58, -533], [-57, -526], [-60, -518], [-76, -503], [-86, -497], [-130, -475], [-151, -459], [-160, -446], [-166, -424], [-166, -414], [-160, -356], [-154, -320], [-144, -274], [-121, -193], [-99, -124], [-45, 23], [-26, 80], [-23, 92], [-19, 102], [-10, 109], [0, 110], [10, 104], [16, 95], [31, -54], [34, -80], [34, -105], [31, -126], [28, -138], [19, -160], [4, -190], [-33, -250], [-44, -271], [-52, -292], [-60, -318], [-58, -334], [-53, -348], [-13, -406], [-5, -415], [4, -423], [14, -429], [22, -432], [31, -433], [44, -431], [56, -423], [71, -393], [82, -360], [87, -337], [91, -302], [96, -193], [100, -145], [106, -108], [120, -79], [127, -71], [135, -63], [167, -41], [189, -30], [259, -1], [281, 11], [291, 18], [312, 37], [320, 47], [332, 68], [336, 79], [339, 90], [341, 104], [339, 115], [334, 123], [315, 138], [305, 144], [282, 152], [206, 165], [182, 173], [161, 183], [154, 188], [139, 203], [132, 211], [126, 221], [121, 232], [101, 316], [96, 353], [96, 366], [98, 389], [104, 398], [115, 408], [129, 409], [141, 407], [156, 394], [165, 385], [179, 365], [207, 321], [223, 302], [232, 294], [243, 288], [256, 281], [271, 278], [281, 279], [290, 282], [298, 288], [305, 296], [316, 311], [321, 322], [324, 333], [325, 344], [325, 357], [322, 371], [315, 386], [309, 395], [261, 459], [231, 495], [216, 512], [199, 528], [169, 552], [159, 558], [145, 565], [133, 570], [111, 576], [86, 578], [72, 578], [40, 572], [18, 564], [-4, 553], [-14, 546], [-23, 538], [-39, 521], [-54, 501], [-81, 459], [-97, 428], [-116, 385], [-136, 329], [-155, 260], [-170, 189], [-205, 10], [-216, -37], [-228, -83]], "len": 4661, "corners": 20, "bridges": 0, "straight": 933 },
  { "id": "g-tr-2005", "name": "Bosphorus Eight", "country": "Turkey", "env": "hills", "desc": "One endless left hander", "m": 1, "pts": [[-218, 562], [-96, 541], [-60, 534], [-13, 520], [20, 508], [28, 503], [33, 496], [36, 487], [29, 450], [10, 382], [10, 358], [14, 335], [17, 324], [22, 311], [37, 288], [45, 279], [62, 263], [90, 242], [129, 220], [169, 202], [216, 186], [262, 174], [308, 166], [342, 164], [409, 162], [443, 168], [455, 169], [475, 166], [486, 162], [497, 156], [508, 147], [517, 136], [523, 124], [531, 100], [532, 88], [532, 76], [522, 26], [522, 14], [525, -1], [535, -11], [564, -10], [588, -6], [611, -4], [633, -4], [643, -5], [655, -7], [666, -11], [677, -23], [679, -37], [679, -48], [679, -59], [675, -81], [667, -102], [659, -117], [652, -123], [605, -155], [563, -177], [509, -202], [387, -252], [334, -278], [303, -296], [261, -324], [250, -333], [245, -341], [242, -350], [242, -366], [247, -380], [258, -392], [267, -399], [278, -405], [289, -410], [302, -414], [315, -417], [349, -418], [384, -413], [521, -382], [604, -359], [615, -357], [653, -369], [676, -379], [695, -393], [704, -401], [713, -414], [725, -436], [733, -460], [736, -485], [736, -502], [729, -519], [719, -538], [701, -566], [658, -615], [648, -625], [637, -632], [620, -640], [606, -642], [581, -642], [485, -627], [415, -613], [356, -600], [298, -584], [241, -565], [196, -549], [141, -526], [68, -490], [60, -484], [50, -472], [52, -456], [56, -446], [69, -428], [75, -417], [80, -405], [81, -392], [78, -330], [73, -281], [65, -233], [54, -184], [41, -136], [29, -101], [10, -55], [-5, -22], [-29, 21], [-48, 52], [-81, 98], [-97, 115], [-135, 148], [-164, 170], [-205, 195], [-247, 218], [-280, 234], [-326, 253], [-464, 307], [-521, 330], [-566, 350], [-609, 373], [-649, 398], [-678, 419], [-706, 442], [-734, 470], [-736, 486], [-734, 501], [-728, 510], [-721, 517], [-708, 522], [-694, 522], [-681, 519], [-667, 519], [-656, 524], [-651, 532], [-650, 541], [-654, 562], [-662, 597], [-663, 609], [-664, 620], [-662, 633], [-652, 642], [-615, 642], [-579, 639], [-544, 635], [-497, 628], [-427, 613], [-229, 564]], "len": 5349, "corners": 18, "bridges": 0, "straight": 600 },
  { "id": "g-mx-1962", "name": "Thin Air Park", "country": "Mexico", "env": "town", "desc": "Huge straight, stadium finish", "m": 1, "pts": [[-459, -498], [-19, -438], [28, -432], [114, -425], [163, -420], [508, -373], [650, -349], [671, -344], [680, -340], [685, -336], [688, -329], [688, -312], [680, -279], [678, -268], [680, -252], [683, -247], [691, -240], [719, -227], [723, -221], [722, -201], [715, -161], [709, -137], [700, -113], [690, -91], [669, -48], [627, 24], [539, 166], [443, 314], [406, 372], [402, 380], [401, 389], [403, 397], [407, 403], [417, 411], [440, 422], [451, 429], [455, 434], [456, 440], [453, 446], [416, 478], [396, 494], [375, 508], [364, 514], [355, 518], [349, 519], [342, 517], [327, 507], [325, 501], [325, 476], [327, 452], [332, 416], [353, 308], [359, 272], [363, 223], [362, 190], [358, 182], [352, 175], [300, 142], [275, 119], [270, 110], [256, 75], [251, 67], [246, 59], [235, 48], [222, 40], [214, 37], [194, 29], [182, 26], [157, 23], [95, 18], [71, 13], [56, 8], [47, 0], [42, -5], [35, -23], [25, -56], [21, -66], [16, -77], [7, -86], [-4, -93], [-81, -136], [-114, -153], [-143, -165], [-197, -177], [-244, -185], [-280, -188], [-390, -197], [-437, -202], [-484, -212], [-525, -225], [-529, -230], [-532, -236], [-541, -366], [-542, -378], [-548, -396], [-553, -401], [-560, -404], [-568, -403], [-578, -394], [-590, -377], [-596, -372], [-605, -368], [-614, -369], [-637, -379], [-649, -383], [-660, -385], [-694, -387], [-715, -392], [-719, -396], [-723, -403], [-723, -410], [-720, -426], [-712, -447], [-701, -465], [-685, -486], [-677, -494], [-656, -507], [-644, -513], [-623, -518], [-603, -519], [-550, -512], [-471, -500]], "len": 4292, "corners": 19, "bridges": 0, "straight": 1266 },
  { "id": "g-ca-1978", "name": "Island Wall", "country": "Canada", "env": "coast", "street": 1, "desc": "Straights, chicanes and a hairpin", "m": 1, "pts": [[211, 429], [250, 607], [259, 654], [262, 678], [264, 703], [263, 739], [260, 763], [250, 811], [247, 835], [248, 859], [251, 875], [262, 885], [271, 890], [292, 897], [301, 902], [309, 908], [313, 919], [311, 931], [306, 942], [295, 951], [282, 956], [264, 956], [254, 955], [210, 943], [167, 929], [137, 912], [98, 886], [21, 820], [11, 811], [2, 800], [-5, 789], [-7, 780], [-6, 770], [0, 749], [3, 736], [1, 726], [-9, 706], [-29, 677], [-45, 659], [-61, 642], [-92, 614], [-118, 596], [-133, 583], [-142, 573], [-150, 561], [-155, 550], [-163, 526], [-165, 514], [-169, 483], [-170, 447], [-167, 340], [-172, 330], [-182, 323], [-198, 319], [-220, 325], [-232, 326], [-247, 322], [-260, 314], [-270, 305], [-278, 294], [-283, 284], [-290, 264], [-301, 219], [-303, 209], [-305, 171], [-312, 98], [-313, 62], [-310, -46], [-306, -85], [-299, -137], [-284, -220], [-276, -256], [-265, -292], [-250, -329], [-240, -334], [-231, -337], [-216, -338], [-205, -341], [-195, -348], [-183, -360], [-174, -374], [-162, -405], [-155, -428], [-145, -464], [-121, -584], [-114, -620], [-109, -668], [-105, -740], [-106, -772], [-110, -805], [-114, -828], [-130, -897], [-137, -940], [-136, -947], [-130, -954], [-117, -956], [-109, -954], [-104, -947], [-100, -932], [-94, -864], [-92, -849], [-90, -840], [-82, -821], [-54, -766], [-33, -721], [-14, -677], [7, -621], [65, -455], [82, -398], [100, -328], [124, -211], [173, 72], [187, 143], [193, 168], [195, 181], [194, 190], [188, 197], [177, 201], [170, 208], [167, 216], [168, 226], [173, 259], [190, 326], [209, 417]], "len": 4354, "corners": 13, "bridges": 0, "straight": 1038 },
  { "id": "g-us-1956", "name": "Finger Lakes", "country": "United States", "env": "forest", "desc": "Fast esses in autumn woods", "m": 1, "pts": [[-338, -515], [-336, -575], [-340, -707], [-338, -743], [-336, -766], [-330, -800], [-320, -834], [-310, -859], [-303, -865], [-296, -870], [-286, -873], [-266, -873], [-184, -867], [-125, -859], [-90, -851], [-67, -845], [-22, -829], [-2, -821], [17, -811], [34, -799], [43, -791], [51, -782], [65, -764], [76, -744], [82, -730], [92, -704], [96, -680], [102, -621], [104, -608], [112, -584], [122, -561], [141, -532], [156, -516], [182, -492], [230, -455], [247, -438], [269, -412], [290, -381], [301, -360], [315, -328], [326, -295], [330, -272], [334, -237], [358, 88], [366, 243], [369, 338], [369, 421], [366, 493], [361, 574], [357, 594], [354, 604], [346, 622], [340, 631], [326, 647], [307, 662], [295, 668], [283, 673], [270, 677], [259, 678], [234, 679], [221, 678], [209, 675], [197, 671], [184, 664], [173, 657], [152, 639], [136, 622], [120, 603], [106, 584], [66, 523], [46, 494], [23, 467], [5, 451], [-23, 432], [-33, 427], [-50, 422], [-62, 421], [-74, 422], [-89, 426], [-102, 433], [-118, 446], [-130, 463], [-135, 477], [-137, 487], [-139, 531], [-138, 567], [-134, 603], [-121, 698], [-117, 746], [-117, 769], [-119, 793], [-126, 832], [-130, 841], [-135, 849], [-144, 859], [-158, 868], [-167, 872], [-177, 874], [-188, 874], [-198, 873], [-208, 870], [-217, 865], [-225, 859], [-232, 853], [-238, 844], [-249, 827], [-253, 818], [-265, 739], [-298, 548], [-309, 465], [-313, 406], [-312, 347], [-307, 300], [-297, 248], [-286, 235], [-279, 229], [-271, 225], [-254, 222], [-232, 224], [-195, 236], [-173, 246], [-100, 290], [-68, 307], [-46, 314], [-34, 317], [-3, 320], [12, 318], [21, 313], [37, 299], [43, 291], [49, 281], [53, 270], [53, 261], [53, 227], [51, 190], [46, 141], [39, 105], [30, 69], [18, 34], [4, 0], [-18, -42], [-30, -59], [-46, -73], [-56, -79], [-65, -83], [-87, -89], [-111, -93], [-148, -94], [-236, -89], [-260, -90], [-283, -94], [-306, -102], [-318, -108], [-329, -114], [-338, -123], [-353, -143], [-358, -156], [-360, -169], [-364, -218], [-364, -265], [-358, -337], [-343, -456], [-339, -504]], "len": 5447, "corners": 16, "bridges": 0, "straight": 855 },
  { "id": "g-us-1909", "name": "Brickyard Infield", "country": "United States", "env": "town", "desc": "Half an oval, half a maze", "m": 1, "pts": [[-344, 173], [-345, 125], [-349, 65], [-371, -179], [-374, -227], [-375, -275], [-374, -335], [-369, -395], [-359, -454], [-348, -499], [-343, -504], [-335, -506], [-286, -507], [-274, -508], [-263, -512], [-255, -517], [-246, -527], [-240, -540], [-239, -552], [-243, -601], [-243, -613], [-239, -637], [-230, -660], [-218, -681], [-210, -690], [-200, -700], [-184, -712], [-174, -718], [-128, -739], [-115, -744], [-106, -747], [-94, -746], [-85, -743], [-76, -738], [-68, -731], [-55, -716], [-51, -708], [-47, -696], [-45, -674], [-44, -606], [-43, -583], [-44, -561], [-48, -549], [-55, -536], [-65, -525], [-83, -509], [-102, -496], [-153, -465], [-181, -444], [-202, -422], [-207, -414], [-209, -405], [-210, -395], [-208, -380], [-205, -369], [-194, -355], [-184, -346], [-174, -340], [-160, -335], [-146, -333], [-133, -334], [-115, -339], [-104, -345], [-73, -367], [-63, -372], [-54, -374], [-45, -374], [-31, -367], [-19, -356], [-13, -346], [-8, -336], [-4, -325], [-2, -302], [2, -229], [2, -157], [-5, 14], [-6, 86], [-3, 159], [0, 195], [5, 232], [10, 245], [19, 256], [31, 267], [37, 270], [52, 276], [73, 280], [127, 277], [139, 279], [153, 285], [160, 290], [168, 297], [172, 304], [179, 325], [184, 335], [189, 343], [196, 349], [205, 353], [214, 356], [222, 357], [236, 358], [249, 357], [287, 351], [299, 351], [311, 352], [321, 355], [331, 362], [339, 376], [344, 389], [347, 403], [351, 429], [351, 443], [348, 468], [341, 515], [334, 567], [329, 592], [321, 618], [318, 627], [310, 640], [285, 674], [268, 690], [249, 703], [218, 719], [195, 727], [173, 732], [118, 738], [36, 743], [-83, 747], [-119, 744], [-143, 739], [-161, 734], [-192, 720], [-211, 710], [-231, 697], [-251, 681], [-279, 651], [-299, 624], [-315, 597], [-325, 573], [-333, 548], [-337, 523], [-343, 447], [-345, 364], [-344, 185]], "len": 4190, "corners": 14, "bridges": 0, "straight": 915 },
  { "id": "g-us-2012", "name": "Lone Star Climb", "country": "United States", "env": "country", "desc": "Big first corner, long back straight", "m": 1, "pts": [[-548, 330], [-430, 426], [-356, 480], [-326, 500], [-302, 513], [-284, 521], [-278, 520], [-273, 517], [-268, 507], [-270, 489], [-277, 466], [-300, 410], [-313, 375], [-320, 351], [-323, 337], [-323, 309], [-315, 279], [-298, 251], [-286, 237], [-265, 223], [-159, 158], [-129, 140], [-120, 133], [-111, 125], [-98, 107], [-89, 85], [-83, 66], [-78, 57], [-63, 36], [-42, 24], [-11, 11], [-2, 7], [8, -1], [15, -9], [20, -20], [28, -67], [31, -82], [36, -93], [41, -104], [49, -114], [57, -123], [69, -134], [82, -144], [97, -152], [113, -159], [127, -162], [147, -162], [162, -158], [184, -150], [246, -119], [266, -111], [276, -111], [293, -119], [313, -134], [324, -143], [340, -159], [368, -195], [379, -203], [391, -208], [400, -210], [413, -210], [428, -206], [439, -200], [453, -185], [463, -168], [470, -161], [478, -158], [498, -158], [521, -160], [555, -166], [601, -178], [667, -199], [674, -203], [679, -207], [696, -224], [712, -242], [771, -318], [888, -458], [908, -488], [914, -501], [915, -507], [914, -513], [904, -520], [899, -521], [892, -521], [838, -506], [713, -464], [598, -431], [458, -397], [327, -369], [208, -348], [77, -328], [17, -321], [-162, -304], [-243, -293], [-253, -290], [-257, -287], [-259, -282], [-258, -278], [-212, -223], [-151, -136], [-146, -126], [-142, -116], [-140, -110], [-142, -100], [-146, -93], [-153, -88], [-159, -86], [-185, -84], [-198, -84], [-212, -85], [-224, -89], [-229, -91], [-239, -101], [-247, -118], [-258, -149], [-265, -159], [-282, -178], [-305, -199], [-312, -202], [-341, -205], [-359, -205], [-363, -203], [-367, -198], [-369, -192], [-362, -173], [-346, -142], [-306, -81], [-282, -42], [-277, -32], [-273, -21], [-271, -8], [-272, 6], [-277, 28], [-289, 60], [-294, 71], [-301, 80], [-313, 88], [-358, 110], [-380, 119], [-391, 121], [-402, 122], [-440, 118], [-478, 104], [-496, 94], [-508, 85], [-536, 42], [-602, -46], [-627, -76], [-633, -82], [-640, -85], [-650, -87], [-659, -87], [-685, -79], [-811, -31], [-844, -17], [-876, 0], [-908, 21], [-913, 28], [-915, 36], [-913, 41], [-908, 47], [-884, 68], [-856, 91], [-558, 322]], "len": 5495, "corners": 27, "bridges": 0, "straight": 1137 },
  { "id": "g-us-2022", "name": "Stadium Marina", "country": "United States", "env": "town", "street": 1, "desc": "Fast sweeps round a car park", "m": 1, "pts": [[-10, -131], [23, -114], [119, -74], [151, -56], [169, -41], [184, -24], [191, -14], [199, 6], [198, 14], [191, 26], [184, 34], [156, 51], [140, 65], [134, 73], [130, 85], [130, 99], [134, 127], [133, 150], [130, 161], [125, 173], [119, 183], [111, 193], [102, 201], [80, 215], [69, 220], [35, 230], [5, 237], [-27, 238], [-61, 234], [-72, 232], [-92, 224], [-133, 204], [-164, 187], [-214, 157], [-332, 81], [-342, 77], [-357, 74], [-374, 73], [-391, 75], [-402, 78], [-412, 82], [-431, 92], [-459, 114], [-469, 120], [-481, 123], [-506, 124], [-517, 122], [-530, 117], [-542, 110], [-550, 104], [-586, 69], [-597, 62], [-609, 57], [-621, 54], [-634, 52], [-648, 54], [-663, 57], [-677, 61], [-702, 70], [-712, 76], [-721, 83], [-729, 92], [-738, 103], [-745, 116], [-749, 129], [-751, 143], [-752, 154], [-751, 165], [-746, 180], [-738, 190], [-730, 195], [-721, 199], [-711, 200], [-701, 199], [-677, 193], [-663, 193], [-638, 195], [-523, 221], [-500, 225], [-477, 227], [-441, 227], [-369, 222], [-275, 212], [-252, 212], [-229, 214], [-217, 216], [-194, 223], [-47, 275], [-10, 285], [27, 293], [53, 296], [78, 297], [104, 297], [127, 296], [150, 293], [172, 288], [195, 282], [428, 197], [463, 184], [502, 167], [557, 139], [635, 96], [645, 89], [654, 80], [665, 66], [661, 54], [652, 45], [618, 24], [610, 17], [605, 9], [601, -1], [599, -11], [599, -21], [600, -33], [604, -44], [610, -51], [618, -57], [633, -63], [644, -64], [667, -61], [679, -61], [691, -61], [702, -64], [712, -70], [720, -77], [744, -105], [749, -116], [751, -128], [750, -137], [738, -142], [728, -149], [727, -165], [730, -177], [745, -214], [746, -226], [745, -236], [736, -243], [725, -247], [688, -248], [593, -255], [498, -259], [379, -263], [93, -269], [-26, -273], [-111, -281], [-292, -305], [-364, -311], [-400, -313], [-436, -312], [-495, -308], [-530, -302], [-569, -293], [-573, -280], [-567, -264], [-558, -255], [-518, -225], [-497, -213], [-486, -208], [-473, -204], [-460, -201], [-449, -202], [-437, -203], [-423, -208], [-398, -218], [-355, -240], [-320, -251], [-296, -255], [-274, -257], [-240, -256], [-218, -251], [-207, -248], [-154, -223], [-112, -199], [-20, -138]], "len": 5412, "corners": 20, "bridges": 0, "straight": 1113 },
  { "id": "g-us-2023", "name": "Neon Boulevard", "country": "United States", "env": "town", "street": 1, "desc": "Two kilometres flat out at night", "m": 1, "pts": [[489, 755], [556, 680], [564, 666], [567, 650], [560, 635], [548, 625], [538, 620], [528, 617], [508, 614], [489, 615], [471, 620], [450, 631], [432, 644], [422, 652], [405, 671], [395, 680], [381, 689], [372, 692], [351, 695], [334, 695], [324, 693], [305, 685], [288, 676], [280, 670], [266, 655], [253, 638], [248, 629], [244, 620], [226, 566], [206, 496], [189, 424], [176, 351], [166, 277], [161, 202], [159, 128], [161, 66], [165, 17], [170, -20], [177, -68], [184, -104], [196, -151], [206, -186], [222, -232], [236, -267], [256, -279], [267, -282], [290, -286], [301, -286], [325, -284], [387, -274], [411, -271], [463, -270], [491, -273], [504, -277], [532, -301], [547, -317], [561, -337], [572, -358], [580, -377], [587, -416], [588, -430], [587, -447], [577, -453], [551, -456], [542, -462], [535, -474], [532, -483], [532, -492], [533, -506], [537, -517], [552, -538], [573, -580], [572, -590], [569, -600], [560, -608], [549, -613], [537, -616], [450, -621], [315, -620], [254, -623], [159, -631], [137, -636], [114, -644], [91, -656], [83, -663], [67, -678], [47, -705], [36, -726], [16, -770], [-7, -836], [-17, -857], [-22, -867], [-36, -885], [-61, -909], [-82, -925], [-94, -932], [-105, -937], [-159, -955], [-204, -969], [-216, -972], [-228, -974], [-240, -973], [-249, -971], [-256, -965], [-260, -956], [-263, -945], [-279, -909], [-296, -876], [-383, -715], [-440, -616], [-456, -586], [-470, -555], [-487, -511], [-520, -401], [-538, -337], [-548, -286], [-559, -221], [-565, -170], [-570, -73], [-571, -24], [-569, 202], [-569, 275], [-581, 552], [-584, 695], [-584, 801], [-585, 814], [-594, 866], [-595, 879], [-593, 891], [-588, 902], [-582, 910], [-574, 912], [-556, 912], [-542, 917], [-534, 924], [-519, 940], [-511, 948], [-494, 959], [-484, 963], [-473, 966], [-425, 973], [-377, 975], [-101, 971], [125, 972], [172, 970], [263, 957], [286, 952], [307, 944], [331, 931], [360, 903], [385, 876], [481, 764]], "len": 6218, "corners": 17, "bridges": 0, "straight": 1137 },
  { "id": "g-au-1953", "name": "Black Swan Lake", "country": "Australia", "env": "coast", "street": 1, "desc": "Park roads round a lake", "m": 1, "pts": [[-152, 421], [-258, 316], [-382, 190], [-385, 180], [-385, 175], [-378, 160], [-371, 147], [-366, 130], [-363, 109], [-363, 94], [-364, 79], [-367, 64], [-377, 41], [-382, 33], [-401, 13], [-484, -66], [-552, -138], [-574, -165], [-616, -219], [-628, -236], [-648, -266], [-675, -309], [-700, -354], [-723, -399], [-726, -408], [-725, -419], [-720, -426], [-710, -431], [-698, -434], [-640, -443], [-617, -448], [-598, -454], [-593, -458], [-590, -462], [-585, -477], [-584, -516], [-589, -623], [-592, -660], [-589, -676], [-583, -685], [-575, -692], [-502, -747], [-471, -768], [-450, -781], [-427, -793], [-405, -803], [-295, -844], [-283, -850], [-242, -877], [-233, -881], [-221, -883], [-211, -883], [-202, -878], [-190, -864], [-167, -845], [-157, -838], [-145, -833], [-122, -827], [-59, -822], [-47, -820], [-19, -811], [5, -799], [14, -793], [41, -772], [50, -764], [67, -741], [79, -722], [84, -712], [91, -692], [100, -660], [105, -628], [123, -545], [126, -520], [127, -492], [124, -472], [122, -462], [110, -434], [104, -424], [70, -381], [63, -367], [57, -352], [44, -299], [32, -238], [23, -172], [22, -141], [22, -108], [25, -82], [30, -58], [38, -28], [44, -7], [69, 43], [103, 95], [122, 115], [158, 150], [195, 183], [231, 212], [238, 217], [262, 230], [281, 236], [300, 237], [363, 235], [380, 236], [395, 239], [409, 246], [419, 252], [492, 315], [567, 377], [586, 396], [609, 423], [617, 435], [629, 458], [643, 493], [668, 572], [710, 719], [718, 752], [725, 789], [726, 796], [540, 872], [509, 882], [497, 883], [483, 882], [469, 876], [454, 866], [445, 859], [425, 826], [381, 744], [343, 683], [339, 679], [334, 677], [326, 677], [311, 686], [295, 702], [275, 730], [260, 747], [252, 756], [243, 761], [231, 765], [221, 768], [212, 768], [202, 766], [187, 760], [176, 753], [120, 697], [-143, 429]], "len": 5268, "corners": 18, "bridges": 0, "straight": 771 },
  { "id": "g-za-1961", "name": "Highveld Ring", "country": "South Africa", "env": "country", "desc": "High, dry and flowing", "m": 1, "pts": [[229, 209], [337, 80], [361, 55], [388, 31], [429, -1], [469, -27], [613, -114], [663, -147], [725, -192], [733, -202], [739, -215], [735, -231], [724, -241], [717, -246], [706, -252], [694, -255], [681, -256], [642, -259], [630, -261], [618, -265], [603, -273], [589, -285], [582, -295], [561, -343], [554, -353], [532, -372], [504, -392], [485, -403], [463, -409], [449, -406], [430, -391], [415, -374], [401, -355], [364, -295], [331, -246], [265, -146], [230, -97], [200, -60], [176, -33], [148, -6], [136, 2], [123, 8], [104, 16], [81, 20], [68, 21], [54, 19], [27, 13], [14, 8], [3, 1], [-16, -14], [-33, -31], [-40, -41], [-53, -60], [-95, -134], [-108, -153], [-116, -162], [-134, -176], [-147, -184], [-162, -189], [-179, -189], [-195, -183], [-240, -135], [-272, -96], [-294, -66], [-314, -35], [-332, -3], [-343, 22], [-346, 35], [-346, 52], [-344, 67], [-339, 81], [-324, 106], [-319, 122], [-318, 138], [-322, 163], [-329, 180], [-343, 202], [-353, 212], [-373, 226], [-405, 243], [-437, 259], [-470, 273], [-493, 280], [-516, 284], [-598, 292], [-667, 305], [-690, 312], [-701, 316], [-721, 328], [-733, 337], [-739, 352], [-738, 365], [-730, 379], [-721, 387], [-711, 393], [-676, 406], [-664, 409], [-654, 408], [-619, 403], [-596, 397], [-561, 387], [-538, 378], [-505, 363], [-450, 334], [-332, 264], [-316, 250], [-301, 235], [-288, 218], [-277, 197], [-270, 173], [-264, 149], [-257, 81], [-254, 59], [-248, 38], [-231, -22], [-226, -34], [-219, -45], [-211, -54], [-203, -60], [-194, -64], [-184, -65], [-174, -62], [-165, -56], [-156, -48], [-150, -39], [-133, 2], [-119, 24], [-104, 42], [-80, 66], [-64, 81], [-46, 95], [-12, 115], [-5, 125], [0, 138], [3, 163], [4, 199], [3, 271], [5, 295], [7, 318], [15, 352], [23, 374], [30, 389], [44, 393], [59, 391], [69, 385], [104, 351], [128, 326], [221, 217]], "len": 4535, "corners": 18, "bridges": 0, "straight": 429 },
  { "id": "g-my-1999", "name": "Monsoon Park", "country": "Malaysia", "env": "forest", "desc": "Two straights joined by a hairpin", "m": 1, "pts": [[-241, 39], [-289, 43], [-409, 59], [-469, 64], [-505, 64], [-541, 63], [-554, 62], [-567, 56], [-575, 47], [-580, 35], [-581, 21], [-576, 7], [-564, -4], [-548, -9], [-539, -8], [-530, -6], [-507, 4], [-496, 7], [-484, 5], [-474, -5], [-471, -16], [-474, -32], [-479, -40], [-508, -75], [-518, -93], [-522, -103], [-526, -124], [-528, -146], [-526, -192], [-522, -215], [-513, -242], [-504, -261], [-498, -270], [-484, -288], [-462, -308], [-438, -323], [-391, -340], [-288, -372], [-242, -389], [-162, -422], [-45, -473], [-34, -472], [-24, -466], [-15, -430], [-1, -348], [20, -248], [27, -227], [32, -214], [39, -201], [52, -183], [63, -173], [76, -165], [98, -152], [121, -147], [144, -146], [156, -147], [182, -154], [195, -160], [214, -173], [223, -182], [240, -203], [250, -211], [267, -222], [281, -228], [295, -231], [307, -232], [330, -231], [342, -229], [361, -221], [459, -145], [499, -112], [517, -94], [534, -75], [556, -46], [567, -25], [575, -3], [578, 9], [581, 32], [561, 92], [556, 103], [550, 113], [542, 121], [531, 128], [507, 134], [483, 137], [458, 139], [359, 140], [300, 145], [231, 153], [162, 162], [100, 166], [88, 168], [77, 172], [67, 177], [58, 185], [55, 197], [63, 210], [72, 219], [83, 225], [120, 240], [131, 247], [139, 254], [146, 262], [152, 273], [156, 284], [161, 307], [162, 318], [160, 339], [153, 380], [150, 393], [140, 416], [123, 446], [117, 455], [110, 462], [96, 470], [84, 473], [69, 470], [39, 449], [2, 417], [-57, 357], [-84, 333], [-112, 311], [-143, 294], [-168, 284], [-178, 283], [-187, 283], [-198, 285], [-219, 292], [-274, 323], [-285, 327], [-306, 334], [-318, 336], [-341, 337], [-365, 336], [-378, 333], [-405, 325], [-419, 319], [-428, 312], [-445, 295], [-453, 285], [-460, 274], [-465, 262], [-468, 250], [-470, 236], [-466, 228], [-460, 220], [-450, 215], [-393, 196], [-346, 184], [-286, 174], [-236, 169], [-173, 166], [17, 164], [92, 161], [165, 154], [200, 148], [235, 141], [279, 127], [311, 114], [342, 99], [371, 80], [390, 66], [412, 48], [417, 39], [420, 28], [416, 11], [409, 2], [401, -5], [389, -7], [329, -14], [293, -16], [258, -16], [210, -15], [151, -11], [92, -5], [-134, 27], [-229, 38]], "len": 5555, "corners": 22, "bridges": 0, "straight": 927 },
  { "id": "g-cn-2004", "name": "Snail Shell", "country": "China", "env": "town", "desc": "The first corner never ends", "m": 1, "pts": [[-289, 424], [-346, 440], [-370, 445], [-398, 448], [-419, 448], [-437, 443], [-457, 432], [-477, 416], [-486, 404], [-499, 376], [-499, 344], [-496, 331], [-493, 318], [-485, 307], [-475, 298], [-464, 292], [-452, 288], [-442, 287], [-431, 288], [-415, 294], [-408, 301], [-404, 309], [-403, 320], [-415, 369], [-411, 379], [-402, 390], [-385, 396], [-376, 395], [-367, 392], [-358, 386], [-346, 365], [-340, 351], [-337, 335], [-336, 318], [-338, 302], [-354, 275], [-363, 264], [-422, 200], [-460, 150], [-517, 90], [-524, 81], [-538, 62], [-544, 51], [-554, 24], [-586, -71], [-612, -142], [-614, -153], [-615, -162], [-610, -170], [-600, -174], [-582, -171], [-573, -165], [-549, -146], [-512, -108], [-500, -90], [-480, -58], [-430, 31], [-403, 74], [-389, 91], [-373, 106], [-354, 116], [-334, 124], [-314, 128], [-302, 128], [-280, 126], [-259, 120], [-249, 116], [-239, 110], [-219, 96], [-210, 88], [-194, 70], [-188, 59], [-159, -8], [-142, -34], [-131, -45], [-106, -59], [-96, -63], [-76, -64], [-59, -63], [-44, -57], [-30, -48], [-21, -40], [-6, -21], [0, -12], [13, 20], [23, 41], [30, 50], [40, 61], [52, 65], [64, 62], [75, 58], [84, 52], [92, 44], [99, 35], [122, -8], [122, -18], [115, -38], [100, -70], [82, -101], [23, -190], [-47, -302], [-58, -325], [-78, -374], [-90, -396], [-98, -405], [-107, -412], [-117, -417], [-127, -421], [-136, -418], [-145, -410], [-166, -386], [-176, -379], [-188, -376], [-200, -378], [-213, -389], [-227, -405], [-235, -418], [-239, -430], [-241, -448], [-240, -464], [-237, -480], [-232, -494], [-226, -504], [-219, -512], [-206, -522], [-197, -526], [-178, -532], [-153, -536], [-144, -535], [-122, -532], [-110, -529], [-95, -522], [-78, -513], [-63, -500], [-49, -483], [31, -367], [166, -158], [368, 146], [463, 292], [530, 391], [573, 447], [593, 476], [605, 496], [615, 518], [614, 528], [607, 536], [595, 535], [583, 530], [571, 523], [541, 502], [523, 486], [508, 467], [494, 447], [481, 425], [446, 358], [427, 326], [412, 308], [395, 291], [386, 284], [368, 273], [331, 272], [308, 275], [285, 279], [251, 289], [159, 318], [-277, 421]], "len": 5446, "corners": 26, "bridges": 0, "straight": 1170 },
  { "id": "g-sg-2008", "name": "Lantern Bay", "country": "Singapore", "env": "town", "street": 1, "desc": "Right angles between towers", "m": 1, "pts": [[663, -261], [659, -345], [656, -368], [650, -394], [643, -403], [631, -408], [606, -406], [597, -408], [575, -416], [564, -422], [554, -430], [532, -458], [522, -460], [512, -459], [499, -447], [494, -437], [490, -426], [487, -413], [485, -399], [484, -348], [488, -329], [520, -252], [534, -208], [542, -165], [547, -128], [547, -115], [544, -98], [540, -89], [535, -80], [520, -70], [501, -61], [463, -55], [415, -50], [378, -49], [330, -51], [281, -55], [232, -62], [94, -85], [73, -92], [30, -111], [-23, -137], [-75, -167], [-196, -243], [-215, -255], [-231, -262], [-239, -258], [-255, -235], [-273, -205], [-297, -164], [-339, -81], [-346, -80], [-364, -90], [-382, -106], [-420, -154], [-437, -172], [-446, -180], [-477, -202], [-486, -206], [-496, -206], [-506, -202], [-520, -191], [-527, -184], [-533, -175], [-554, -134], [-681, 92], [-698, 122], [-711, 141], [-715, 151], [-715, 166], [-712, 183], [-706, 196], [-698, 203], [-679, 218], [-650, 236], [-618, 247], [-615, 255], [-621, 267], [-624, 277], [-625, 290], [-624, 300], [-621, 310], [-616, 319], [-608, 331], [-583, 354], [-564, 371], [-537, 392], [-519, 408], [-510, 427], [-493, 452], [-487, 458], [-482, 460], [-472, 460], [-464, 459], [-457, 454], [-453, 449], [-445, 433], [-433, 398], [-426, 375], [-420, 339], [-403, 203], [-384, 99], [-372, 44], [-359, -12], [-355, -23], [-348, -32], [-342, -38], [-332, -45], [-319, -47], [-309, -45], [-249, 5], [-205, 48], [-177, 72], [-167, 79], [-145, 92], [-132, 98], [-120, 102], [-96, 106], [-38, 112], [10, 115], [189, 122], [302, 129], [334, 130], [345, 129], [353, 131], [357, 137], [356, 157], [357, 166], [360, 176], [365, 185], [373, 195], [384, 201], [393, 204], [436, 212], [470, 216], [638, 226], [657, 225], [663, 222], [691, 181], [712, 148], [715, 134], [715, 120], [702, 22], [664, -249]], "len": 4912, "corners": 21, "bridges": 0, "straight": 456 },
  { "id": "g-az-2016", "name": "Old Wall City", "country": "Azerbaijan", "env": "town", "street": 1, "desc": "A castle, then two kilometres flat", "m": 1, "pts": [[868, -371], [957, -403], [990, -417], [1010, -429], [1027, -442], [1032, -451], [1033, -460], [1031, -473], [1024, -496], [991, -558], [948, -653], [940, -675], [930, -711], [920, -733], [914, -742], [905, -749], [898, -754], [878, -756], [866, -756], [855, -753], [843, -750], [821, -740], [756, -703], [589, -639], [512, -607], [315, -517], [182, -460], [108, -423], [100, -417], [97, -407], [96, -384], [97, -373], [104, -350], [116, -329], [157, -264], [168, -242], [171, -231], [173, -220], [173, -195], [167, -187], [158, -182], [120, -171], [27, -133], [-5, -116], [-87, -67], [-106, -49], [-113, -38], [-114, -27], [-113, -16], [-106, -2], [-102, 11], [-106, 24], [-112, 31], [-137, 53], [-166, 76], [-245, 132], [-404, 252], [-416, 253], [-433, 230], [-444, 209], [-456, 175], [-481, 79], [-487, 69], [-495, 65], [-508, 70], [-539, 54], [-564, 55], [-580, 53], [-587, 47], [-596, 12], [-600, 3], [-610, -11], [-625, -10], [-650, -3], [-739, 33], [-805, 62], [-848, 84], [-899, 111], [-928, 129], [-958, 149], [-968, 158], [-976, 170], [-986, 194], [-993, 217], [-1005, 262], [-1024, 322], [-1030, 346], [-1033, 376], [-1034, 411], [-1031, 446], [-1022, 528], [-1021, 563], [-1023, 593], [-1012, 613], [-997, 631], [-979, 645], [-958, 657], [-924, 671], [-850, 695], [-827, 704], [-781, 725], [-728, 752], [-714, 756], [-700, 752], [-693, 744], [-676, 714], [-632, 632], [-612, 591], [-606, 581], [-591, 562], [-574, 544], [-547, 519], [-471, 456], [-441, 430], [-431, 420], [-426, 411], [-415, 379], [-411, 354], [-405, 304], [-401, 280], [-397, 270], [-392, 261], [-386, 253], [-378, 246], [-361, 235], [-323, 206], [-200, 110], [-134, 61], [-114, 49], [-92, 37], [-16, 3], [93, -43], [252, -111], [591, -256], [857, -367]], "len": 5997, "corners": 17, "bridges": 0, "straight": 1161 },
  { "id": "g-ru-2014", "name": "Medal Park", "country": "Russia", "env": "coast", "street": 1, "desc": "Right angles round a plaza", "m": 1, "pts": [[758, -249], [698, -148], [678, -118], [664, -99], [641, -73], [625, -57], [600, -37], [573, -20], [544, -7], [523, -1], [142, 101], [107, 113], [37, 139], [14, 146], [-9, 152], [-45, 157], [-69, 157], [-83, 155], [-88, 151], [-97, 118], [-113, 94], [-136, 68], [-170, 36], [-225, -8], [-243, -20], [-265, -30], [-276, -34], [-298, -40], [-320, -42], [-342, -42], [-368, -39], [-381, -36], [-394, -32], [-417, -22], [-438, -9], [-457, 6], [-473, 23], [-488, 44], [-500, 67], [-511, 93], [-514, 106], [-517, 134], [-517, 157], [-514, 180], [-511, 193], [-502, 219], [-498, 230], [-487, 252], [-455, 304], [-445, 325], [-442, 337], [-438, 363], [-444, 374], [-508, 420], [-558, 454], [-609, 486], [-661, 517], [-714, 546], [-768, 572], [-801, 585], [-817, 586], [-828, 579], [-836, 569], [-849, 550], [-867, 519], [-878, 498], [-892, 465], [-904, 432], [-915, 398], [-926, 355], [-928, 330], [-923, 279], [-917, 243], [-912, 219], [-904, 196], [-900, 187], [-892, 183], [-858, 174], [-823, 169], [-703, 160], [-656, 153], [-633, 147], [-604, 137], [-598, 132], [-593, 125], [-588, 115], [-584, 104], [-581, 93], [-575, 49], [-574, 36], [-577, 13], [-584, -9], [-592, -32], [-635, -119], [-648, -153], [-655, -175], [-659, -198], [-659, -219], [-656, -228], [-650, -236], [-641, -242], [-621, -254], [-600, -263], [-556, -276], [-505, -288], [-468, -294], [-419, -296], [-374, -294], [-336, -290], [-288, -281], [-216, -270], [-182, -262], [-148, -252], [-102, -235], [-54, -215], [52, -165], [84, -151], [140, -130], [173, -122], [206, -116], [230, -114], [254, -113], [278, -114], [301, -117], [335, -124], [347, -128], [381, -142], [393, -144], [405, -144], [418, -141], [423, -132], [428, -121], [434, -82], [438, -70], [444, -59], [455, -49], [463, -45], [472, -42], [481, -42], [504, -46], [517, -50], [538, -59], [557, -72], [566, -80], [583, -99], [604, -130], [628, -158], [641, -179], [648, -198], [647, -205], [629, -219], [610, -231], [601, -238], [593, -245], [585, -257], [582, -273], [592, -299], [604, -319], [659, -397], [722, -500], [751, -553], [765, -571], [773, -578], [785, -586], [811, -578], [835, -569], [880, -549], [924, -525], [928, -516], [921, -494], [912, -471], [902, -449], [884, -418], [855, -377], [794, -299], [765, -259]], "len": 5852, "corners": 15, "bridges": 0, "straight": 561 },
  { "id": "g-sa-2021", "name": "Corniche Sprint", "country": "Saudi Arabia", "env": "coast", "street": 1, "desc": "The fastest street circuit here", "m": 1, "pts": [[142, 740], [132, 705], [123, 669], [100, 544], [89, 495], [75, 449], [67, 426], [57, 405], [39, 375], [26, 356], [10, 339], [-7, 324], [-14, 323], [-25, 325], [-35, 331], [-46, 333], [-55, 331], [-63, 327], [-69, 319], [-72, 308], [-72, 297], [-63, 264], [-43, 202], [-40, 192], [-40, 171], [-42, 147], [-75, -25], [-80, -71], [-81, -97], [-83, -109], [-90, -121], [-99, -127], [-123, -134], [-138, -143], [-150, -154], [-162, -171], [-172, -193], [-175, -206], [-177, -216], [-177, -238], [-175, -250], [-172, -262], [-165, -276], [-143, -311], [-135, -329], [-131, -348], [-131, -363], [-133, -378], [-137, -404], [-140, -416], [-145, -428], [-151, -440], [-159, -450], [-168, -458], [-201, -481], [-209, -490], [-213, -500], [-217, -524], [-218, -548], [-217, -572], [-212, -619], [-210, -629], [-204, -639], [-197, -648], [-181, -662], [-172, -667], [-160, -672], [-134, -681], [-122, -687], [-114, -697], [-109, -708], [-106, -718], [-102, -751], [-92, -797], [-80, -833], [-69, -863], [-66, -875], [-61, -912], [-58, -946], [-65, -1144], [-64, -1242], [-65, -1266], [-67, -1290], [-76, -1325], [-80, -1337], [-85, -1345], [-92, -1353], [-106, -1362], [-117, -1367], [-128, -1370], [-139, -1369], [-150, -1367], [-164, -1359], [-179, -1349], [-187, -1338], [-195, -1316], [-198, -1294], [-198, -1280], [-196, -1266], [-191, -1243], [-187, -1232], [-176, -1213], [-140, -1158], [-132, -1139], [-122, -1106], [-118, -1082], [-115, -1059], [-118, -1011], [-123, -989], [-131, -967], [-144, -939], [-166, -895], [-175, -874], [-178, -862], [-181, -838], [-181, -796], [-188, -781], [-198, -769], [-205, -764], [-214, -760], [-237, -754], [-248, -750], [-257, -745], [-272, -730], [-279, -721], [-284, -712], [-290, -686], [-294, -653], [-295, -605], [-293, -578], [-288, -549], [-281, -525], [-272, -502], [-250, -458], [-232, -417], [-224, -396], [-215, -364], [-211, -340], [-208, -315], [-209, -290], [-213, -243], [-213, -218], [-206, -170], [-203, -160], [-192, -130], [-181, -105], [-138, -36], [-120, -4], [-111, 18], [-103, 42], [-93, 80], [-90, 105], [-87, 138], [-86, 172], [-88, 198], [-98, 268], [-110, 311], [-109, 324], [-105, 338], [-101, 346], [-95, 353], [-58, 384], [-45, 400], [-38, 410], [-28, 432], [-24, 443], [-17, 478], [-15, 512], [-15, 522], [-18, 534], [-28, 557], [-80, 653], [-101, 698], [-109, 720], [-117, 746], [-120, 759], [-124, 786], [-126, 823], [-124, 845], [-121, 868], [-116, 891], [-78, 1023], [-70, 1044], [-56, 1077], [-39, 1108], [-27, 1128], [1, 1167], [26, 1199], [44, 1219], [70, 1246], [98, 1269], [151, 1305], [199, 1342], [220, 1354], [243, 1366], [255, 1370], [271, 1366], [286, 1356], [291, 1349], [295, 1341], [294, 1324], [291, 1301], [271, 1220], [234, 1042], [223, 994], [202, 924], [146, 751]], "len": 6179, "corners": 25, "bridges": 0, "straight": 891 },
  { "id": "g-bh-2002", "name": "Desert Lights", "country": "Bahrain", "env": "coast", "desc": "Heavy braking, heavy traction", "m": 1, "pts": [[-380, -31], [-376, -127], [-370, -379], [-376, -479], [-376, -516], [-374, -540], [-369, -564], [-366, -575], [-358, -596], [-349, -598], [-339, -595], [-323, -581], [-306, -561], [-297, -551], [-286, -544], [-274, -540], [-249, -543], [-192, -564], [-181, -566], [-162, -568], [-85, -562], [-1, -552], [83, -538], [178, -518], [272, -496], [386, -465], [394, -462], [404, -452], [406, -439], [404, -427], [399, -414], [387, -400], [365, -382], [311, -343], [294, -329], [231, -265], [225, -257], [216, -238], [203, -207], [190, -186], [167, -172], [157, -170], [136, -171], [102, -178], [91, -179], [75, -179], [59, -176], [46, -169], [22, -146], [7, -129], [-7, -110], [-47, -52], [-69, -25], [-97, 1], [-113, 4], [-123, -4], [-126, -20], [-125, -55], [-119, -103], [-100, -197], [-87, -277], [-80, -322], [-79, -332], [-80, -342], [-87, -365], [-95, -379], [-111, -398], [-131, -414], [-149, -423], [-156, -421], [-160, -414], [-169, -392], [-171, -381], [-174, -358], [-177, -298], [-190, -48], [-197, 124], [-203, 209], [-203, 233], [-202, 269], [-200, 281], [-190, 295], [-175, 303], [-165, 306], [-155, 307], [-133, 306], [-107, 300], [-97, 297], [-79, 287], [-68, 280], [-56, 271], [-41, 256], [-27, 237], [-15, 215], [1, 171], [10, 151], [20, 132], [26, 124], [42, 108], [61, 94], [72, 88], [92, 83], [113, 80], [124, 80], [146, 83], [168, 90], [189, 101], [240, 124], [270, 141], [294, 159], [301, 167], [317, 194], [317, 207], [310, 221], [295, 235], [247, 270], [198, 304], [137, 342], [75, 378], [2, 419], [-94, 468], [-351, 597], [-369, 598], [-377, 591], [-385, 581], [-391, 570], [-401, 546], [-405, 522], [-407, 499], [-403, 348], [-398, 229], [-381, -19]], "len": 5402, "corners": 20, "bridges": 0, "straight": 867 },
  { "id": "g-qa-2004", "name": "Pearl Sweep", "country": "Qatar", "env": "coast", "desc": "Quick corners one after another", "m": 1, "pts": [[-404, 154], [-558, -126], [-599, -190], [-611, -212], [-615, -223], [-621, -245], [-623, -256], [-622, -266], [-620, -277], [-617, -285], [-613, -293], [-600, -305], [-592, -311], [-582, -316], [-571, -319], [-561, -319], [-550, -318], [-529, -313], [-518, -308], [-497, -297], [-478, -282], [-429, -245], [-409, -232], [-398, -227], [-372, -219], [-362, -218], [-353, -218], [-341, -220], [-330, -225], [-321, -232], [-312, -241], [-306, -250], [-302, -260], [-300, -269], [-298, -302], [-303, -375], [-304, -399], [-301, -430], [-295, -445], [-288, -460], [-169, -603], [-120, -657], [-85, -690], [-46, -724], [-37, -727], [-27, -729], [-9, -730], [0, -729], [9, -726], [34, -710], [55, -694], [64, -685], [81, -666], [96, -642], [99, -624], [99, -609], [94, -594], [70, -561], [46, -536], [-23, -471], [-38, -453], [-52, -434], [-64, -413], [-64, -401], [-61, -390], [-54, -382], [-44, -375], [-30, -373], [-20, -376], [15, -392], [104, -436], [137, -451], [183, -468], [218, -477], [258, -483], [269, -482], [278, -480], [287, -477], [295, -472], [303, -466], [309, -459], [313, -451], [317, -442], [320, -426], [320, -411], [315, -398], [305, -381], [277, -358], [262, -342], [243, -317], [232, -300], [218, -272], [206, -241], [203, -230], [196, -193], [190, -177], [179, -164], [168, -155], [141, -144], [117, -138], [44, -127], [22, -119], [11, -114], [-2, -107], [-11, -99], [-17, -85], [-19, -71], [-19, -61], [-16, -51], [-10, -41], [16, -13], [35, 4], [66, 26], [98, 45], [119, 55], [141, 62], [173, 71], [216, 77], [249, 78], [307, 71], [413, 51], [436, 48], [460, 47], [483, 49], [514, 55], [526, 59], [545, 71], [554, 78], [562, 89], [589, 129], [606, 159], [619, 191], [623, 206], [623, 221], [621, 235], [616, 245], [570, 329], [550, 359], [542, 368], [525, 386], [510, 392], [496, 396], [464, 395], [441, 392], [418, 387], [314, 359], [280, 352], [245, 347], [216, 347], [198, 352], [184, 362], [173, 375], [159, 394], [141, 424], [130, 445], [115, 477], [74, 578], [60, 611], [38, 653], [19, 683], [-2, 710], [-9, 717], [-17, 723], [-25, 727], [-36, 730], [-47, 730], [-64, 728], [-81, 722], [-89, 715], [-115, 691], [-139, 665], [-154, 647], [-176, 619], [-196, 590], [-214, 560], [-238, 518], [-264, 464], [-289, 408], [-356, 251], [-377, 207], [-399, 164]], "len": 5390, "corners": 18, "bridges": 0, "straight": 1023 },
  { "id": "g-ae-2009", "name": "Twilight Marina", "country": "United Arab Emirates", "env": "coast", "desc": "Marina, hotel and a long chase", "m": 1, "pts": [[-10, 103], [26, 99], [147, 88], [183, 83], [218, 74], [243, 67], [252, 57], [259, 43], [260, 30], [228, -113], [215, -156], [211, -164], [202, -177], [187, -190], [175, -196], [152, -204], [118, -213], [95, -222], [76, -234], [59, -247], [41, -267], [32, -279], [26, -291], [22, -303], [18, -322], [17, -332], [19, -354], [22, -366], [39, -424], [47, -456], [52, -492], [53, -515], [53, -538], [25, -778], [16, -825], [14, -834], [7, -843], [-5, -853], [-13, -856], [-21, -857], [-29, -855], [-38, -852], [-45, -845], [-54, -829], [-62, -807], [-72, -773], [-89, -698], [-109, -628], [-132, -560], [-199, -377], [-287, -116], [-332, 39], [-383, 196], [-404, 252], [-405, 261], [-404, 266], [-399, 272], [-389, 272], [-351, 267], [-342, 267], [-335, 276], [-329, 286], [-325, 297], [-314, 357], [-305, 384], [-295, 407], [-283, 431], [-270, 451], [-249, 479], [-226, 505], [-207, 522], [-159, 561], [-43, 651], [4, 689], [33, 710], [62, 730], [104, 755], [137, 772], [314, 854], [324, 857], [342, 857], [352, 855], [361, 853], [370, 849], [378, 843], [387, 834], [393, 826], [399, 813], [405, 789], [403, 770], [399, 756], [394, 743], [386, 731], [375, 720], [360, 711], [346, 704], [335, 702], [287, 697], [176, 690], [141, 686], [122, 683], [101, 675], [69, 657], [10, 615], [4, 607], [-15, 557], [-21, 535], [-25, 512], [-25, 501], [-23, 482], [-18, 477], [2, 472], [54, 467], [75, 460], [81, 457], [87, 450], [93, 439], [99, 390], [99, 378], [98, 367], [95, 356], [89, 344], [83, 337], [72, 333], [58, 330], [45, 328], [29, 328], [-25, 333], [-123, 351], [-161, 354], [-179, 354], [-196, 351], [-208, 347], [-224, 331], [-237, 313], [-262, 262], [-285, 225], [-295, 205], [-299, 190], [-300, 164], [-297, 154], [-292, 147], [-284, 143], [-221, 132], [-22, 105]], "len": 5273, "corners": 17, "bridges": 0, "straight": 1116 }
];

// src/shared/presets.js
var curve = (p) => {
  const o = [], n = p.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => p[(i + k + n) % n]);
    for (let t = 0; t < 1; t += 0.1) o.push([0, 1].map((k) => Math.round(0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))));
  }
  return o;
};
var PRESETS = [
  { id: "p1", name: "Kite Bay", env: "coast", desc: "Fast sweeps along the sea", pts: curve([[120, 420], [420, 430], [720, 420], [880, 330], [860, 180], [700, 110], [560, 190], [420, 230], [280, 120], [120, 140], [50, 280]]) },
  { id: "p2", name: "Shoelace", env: "country", desc: "Crosses over itself on a bridge", pts: curve([[80, 470], [300, 400], [520, 270], [740, 120], [900, 110], [950, 260], [860, 420], [700, 430], [520, 270], [330, 110], [130, 90], [40, 250]]) },
  { id: "p3", name: "Paperclip", env: "forest", desc: "Long straights, slow hairpins", pts: curve([[80, 500], [500, 505], [860, 490], [930, 400], [830, 330], [500, 335], [250, 320], [200, 240], [290, 170], [600, 180], [840, 160], [890, 80], [780, 20], [400, 25], [90, 40], [20, 240]]) },
  { id: "p4", name: "Bell Street", env: "town", desc: "Tight corners between houses", pts: curve([[100, 480], [420, 500], [640, 400], [800, 480], [940, 400], [900, 260], [760, 210], [840, 90], [700, 20], [520, 90], [470, 240], [340, 280], [240, 160], [100, 190], [40, 340]]) },
  { id: "p5", name: "Goat Pass", env: "hills", desc: "Mountain switchbacks", pts: curve([[60, 520], [500, 530], [900, 510], [960, 420], [860, 350], [640, 400], [520, 330], [640, 240], [860, 250], [930, 150], [820, 60], [600, 110], [430, 60], [330, 160], [380, 300], [240, 390], [110, 300], [40, 400]]) },
  { id: "p6", name: "The Dish", env: "country", desc: "Two bends, nowhere to hide", pts: curve([[220, 100], [500, 90], [780, 100], [930, 200], [930, 330], [780, 430], [500, 440], [220, 430], [70, 330], [70, 200]]) },
  ...CIRCUITS
];

// src/shared/clock.js
var lost = 0;
var held = 0;
var clock = {
  now: () => (held || performance.now()) - lost,
  get paused() {
    return !!held;
  },
  pause() {
    held ||= performance.now();
  },
  resume() {
    if (held) {
      lost += performance.now() - held;
      held = 0;
    }
  }
};

// src/shared/room.js
var now = () => Math.round(clock.now());
var clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);
var info = (t) => ({ len: Math.round(t.len), corners: t.corners, bridges: t.bridges, straight: t.straight });
var READY = PRESETS.map((p) => ({ id: p.id, name: p.name, by: "", color: 7, pts: p.pts, flip: false, start: 0, env: p.env, desc: p.desc, ready: true, ...p.country ? { country: p.country } : {}, ...p.street ? { street: p.street } : {}, ...p.m !== void 0 ? { m: p.m } : {}, ...p.len ? { len: p.len, corners: p.corners, bridges: p.bridges, straight: p.straight } : info(buildTrack(p.pts).track) }));
function createRoom(meta, { urls: urls2, onKick, onChange, extra = [], recs = {}, rules = {}, roster = null, watch = false }) {
  let held2 = 0, lost2 = 0, heldBy = 0;
  const time = () => (held2 || clock.now()) - lost2, now2 = () => Math.round(time());
  function hold(p) {
    if (!!p === !!held2) return;
    if (p) {
      held2 = clock.now();
      heldBy = p.id;
    } else {
      lost2 += clock.now() - held2;
      held2 = heldBy = 0;
    }
    all(pausedMsg());
  }
  const pausedMsg = () => ({ t: "paused", on: !!held2, by: heldBy, name: players.get(heldBy)?.name || "", now: now2() });
  const players = /* @__PURE__ */ new Map();
  const wall2 = [];
  for (const w of extra) {
    const b = buildTrack(w.pts, w.flip, w.start || 0, w.m);
    if (b.ok) wall2.push({ by: "", color: 7, start: 0, ...w, ...info(b.track) });
  }
  for (const w of READY) wall2.push({ ...w });
  for (const w of wall2) if (recs[w.id]) w.rec = recs[w.id];
  const set = { laps: 3, grid: 6, pace: "quick", time: "day", pens: true, kind: "race", ...rules };
  let nextId2 = 1, nextTrack = 1, leader = 0, race = null, phase = "lobby";
  const send = (p, o) => {
    if (p.ws?.open) p.ws.send(JSON.stringify(o));
  };
  const all = (o) => {
    const s = JSON.stringify(o);
    for (const p of players.values()) if (p.ws?.open) p.ws.send(s);
  };
  const online = () => [...players.values()].filter((p) => p.ws);
  function lobby() {
    if (!players.get(leader)?.ws) leader = online()[0]?.id || 0;
    onChange();
    all({ t: "lobby", phase, leader, set, urls: urls2(), players: [...players.values()].map((p) => ({ id: p.id, name: p.name, color: p.color, wins: p.wins, vote: p.vote, on: !!p.ws })), wall: wall2.map((w) => w.id) });
  }
  const wallMsg = (w) => ({ t: "track", id: w.id, name: w.name, by: w.by, color: w.color, ...w.ready ? {} : { pts: w.pts }, flip: w.flip, start: w.start, env: w.env, desc: w.desc || "", ...w.ready ? { ready: true } : {}, ...w.country ? { country: w.country } : {}, ...w.street ? { street: w.street } : {}, ...w.m !== void 0 ? { m: w.m } : {}, len: w.len, corners: w.corners, bridges: w.bridges, straight: w.straight, rec: w.rec ? { name: w.rec.name, ms: w.rec.ms, color: w.rec.color } : null });
  const freeColor = (want) => {
    const used = new Set([...players.values()].map((p) => p.color));
    if (Number.isInteger(want) && COLORS[want] && !used.has(want)) return want;
    return COLORS.findIndex((_, i) => !used.has(i));
  };
  function drop2(p) {
    players.delete(p.id);
    for (const q of players.values()) if (!wall2.some((w) => w.id === q.vote)) q.vote = null;
  }
  const holds = (token) => [...players.values()].some((p) => p.token === token);
  const full = () => [...players.values()].filter((p) => p.ws || race?.cars.some((c) => c.id === p.id)).length >= MAX_PLAYERS;
  function enter(s) {
    let me = [...players.values()].find((p) => p.token === s.token);
    if (me) me.name = s.name;
    else {
      for (const p of [...players.values()]) if (players.size >= MAX_PLAYERS && !p.ws && !race?.cars.some((c) => c.id === p.id)) drop2(p);
      if (players.size >= MAX_PLAYERS) return false;
      while (players.has(nextId2) || race?.cars.some((c) => c.id === nextId2)) nextId2 = nextId2 % 199 + 1;
      me = { id: nextId2, token: s.token, name: s.name, color: freeColor(s.color), wins: 0, vote: null };
      nextId2 = nextId2 % 199 + 1;
      players.set(me.id, me);
    }
    me.ws = s.ws;
    clearTimeout(me.bye);
    s.player = me;
    send(me, { t: "welcome", id: me.id, color: me.color, now: now2(), room: { code: api.code, name: api.name, main: api.main } });
    for (const w of wall2) send(me, wallMsg(w));
    lobby();
    if (race) {
      me.loaded = false;
      send(me, raceMsg());
      if (race.goAt) send(me, { t: "go", at: race.goAt });
      if (phase === "results") send(me, race.results);
    }
    if (held2 || lost2) send(me, pausedMsg());
    return true;
  }
  function resume(s, raceId) {
    const me = [...players.values()].find((p) => p.token === s.token);
    if (!me) return enter(s);
    me.ws = s.ws;
    clearTimeout(me.bye);
    s.player = me;
    send(me, { t: "resumed" });
    lobby();
    if (race && race.id !== raceId) {
      me.loaded = false;
      send(me, raceMsg());
    } else if (!race && raceId) send(me, { t: "tolobby" });
    if (race) {
      if (race.goAt) send(me, { t: "go", at: race.goAt });
      if (phase === "results") send(me, race.results);
    }
    if (held2 || lost2) send(me, pausedMsg());
    return true;
  }
  function leave(s, onPurpose) {
    const p = s.player;
    s.player = null;
    if (!p || p.ws !== s.ws) return;
    p.ws = null;
    if (held2 && p.id === heldBy) hold(null);
    const c = race?.cars.find((c2) => c2.id === p.id);
    if (c) c.auto = true;
    if (onPurpose) drop2(p);
    else p.bye = setTimeout(() => {
      if (!p.ws && !race?.cars.some((c2) => c2.id === p.id)) {
        drop2(p);
        lobby();
      }
    }, 15e3);
    if (!online().length) {
      race = null;
      phase = "lobby";
      emptyAt = now2();
    }
    lobby();
    maybeGo();
  }
  let emptyAt = now2(), raceNo = 0;
  const api = {
    ...meta,
    enter,
    resume,
    leave,
    tick,
    now: now2,
    holds,
    full,
    message: (s, m) => s.player && handle2(s.player, m),
    state: (s, d) => s.player && carState(s.player, d),
    rename: (s) => {
      if (s.player) {
        s.player.name = s.name;
        lobby();
      }
    },
    invite: () => {
      set.grid = 0;
    },
    get count() {
      return online().length;
    },
    get phase() {
      return phase;
    },
    get idle() {
      return online().length ? 0 : now2() - emptyAt;
    },
    close() {
      for (const p of players.values()) clearTimeout(p.bye);
    }
  };
  function handle2(p, m) {
    const boss = p.id === leader;
    switch (m.t) {
      case "me":
        if (m.name) p.name = clean(m.name, 12) || p.name;
        if (phase === "lobby" && Number.isInteger(m.color) && m.color !== p.color) p.color = freeColor(m.color) === m.color ? m.color : p.color;
        return lobby();
      case "vote":
        if (wall2.some((w) => w.id === m.id)) p.vote = p.vote === m.id ? null : m.id;
        return lobby();
      case "draw": {
        if (!Array.isArray(m.pts) || m.pts.length > 400 || now2() - (p.lastDraw || -9e9) < 700) return;
        p.lastDraw = now2();
        const pts = m.pts.filter((q) => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])).map((q) => [Math.round(Math.max(-5e3, Math.min(5e3, q[0]))), Math.round(Math.max(-5e3, Math.min(5e3, q[1])))]);
        const unit = Number.isFinite(m.m) && m.m >= 0.5 && m.m <= 2 ? m.m : void 0;
        const start = Number.isFinite(m.start) ? Math.max(-1, Math.min(1, m.start)) : 0, b = buildTrack(pts, !!m.flip, start, unit);
        if (!b.ok) return send(p, { t: "toast", msg: b.msg });
        const w = { id: "t" + nextTrack++, name: clean(m.name, 18) || p.name + "'s loop", by: p.name, color: p.color, pts, flip: !!m.flip, start, env: ENVS.includes(m.env) ? m.env : "country", ...unit !== void 0 ? { m: unit } : {}, ...info(b.track) };
        if (m.rec && Number.isFinite(m.rec.ms) && m.rec.ms > 8e3 && m.rec.ms < 9e5) w.rec = { name: clean(m.rec.name, 12) || "A friend", ms: Math.round(m.rec.ms), color: 7 };
        const own = wall2.filter((x) => !x.ready);
        if (own.length >= 16) {
          const old = own[own.length - 1], dead = wall2.indexOf(old);
          wall2.splice(dead, 1);
          for (const q of players.values()) if (q.vote === old.id) q.vote = null;
        }
        wall2.unshift(w);
        p.vote = w.id;
        all(wallMsg(w));
        return lobby();
      }
      case "set":
        if (!boss) return;
        if (LAPS.includes(m.laps)) set.laps = m.laps;
        if (GRIDS.includes(m.grid)) set.grid = m.grid;
        if (typeof m.pens === "boolean") set.pens = m.pens;
        if (m.kind === "race" || m.kind === "practice") set.kind = m.kind;
        if (Object.hasOwn(PACES, m.pace)) set.pace = m.pace;
        if (TIMES.includes(m.time)) set.time = m.time;
        return lobby();
      case "pause":
        if (!m.on) {
          if (held2 && (boss || p.id === heldBy)) hold(null);
        } else if (!held2 && race?.goAt && phase === "race" && (boss || online().length === 1)) hold(p);
        return;
      case "start":
        if (boss && phase !== "race") startRace(m.again ? race?.wallId : online().some((q) => q.vote) ? null : m.wall);
        return;
      case "restart":
        if (boss && race && online().length === 1) startRace(race.wallId);
        return;
      case "lobby":
        if (boss && race) {
          hold(null);
          race = null;
          phase = "lobby";
          for (const q of [...players.values()]) if (!q.ws) drop2(q);
          all({ t: "tolobby" });
          lobby();
        }
        return;
      case "loaded":
        p.loaded = true;
        return maybeGo();
      case "ghost": {
        const w = wall2.find((x) => x.id === m.id);
        if (!w?.rec || w.rec.pid !== p.id || w.rec.ms !== m.ms || !Array.isArray(m.d) || m.d.length > 7200 || m.d.length % 3 || !m.d.every(Number.isFinite)) return;
        w.rec.ghost = m.d;
        return;
      }
      case "touch": {
        const a = race?.cars.find((c) => c.id === p.id), b = race?.cars.find((c) => c.id === m.id);
        if (!race || phase !== "race" || !a || !b || a === b || a.auto || ![m.v, m.f, m.along].every(Number.isFinite) || Math.hypot(a.x - b.x, a.z - b.z) > 25 || (a.flags | b.flags) & F_SAFE) return;
        knock(a, b, m);
        return race.pens && contact(a, b, m, now2());
      }
      case "back": {
        const c = race?.cars.find((c2) => c2.id === p.id);
        if (c && c.auto && !c.done) {
          c.auto = false;
          c.at = now2();
          send(p, { t: "control", x: c.x, z: c.z, yaw: c.yaw, vx: c.vx, vz: c.vz, i: c.i, prog: c.prog, pi: c.pi, ers: c.ers, pen: c.pen });
        }
        return;
      }
      case "kick":
        if (boss && m.id !== p.id) {
          const q = players.get(m.id);
          if (q && phase === "lobby") {
            q.ws ? onKick(q.token) : drop2(q);
            lobby();
          }
        }
        return;
    }
  }
  const BOTS = [
    { name: "Okafor", how: "Sits close and looks for a gap at every corner.", hunt: 1, aggr: 0.7, push: 0.4 },
    { name: "Lindqvist", how: "Hard to pass. Covers the inside.", guard: 1, def: 0.85, push: 0.6 },
    { name: "Moreau", how: "The same lap, every lap.", flat: 1, slip: 4e-3 },
    { name: "Tanaka", how: "Quick, and sometimes too quick.", wild: 1, aggr: 0.6, slip: 0.07 },
    { name: "Haddad", how: "Gets faster when the end is in sight.", late: 1, aggr: 0.5 },
    { name: "Pires", how: "Best starts on the grid.", jump: 1, def: 0.5 },
    { name: "Novak", how: "Races clean and leaves you room.", clean: 1, aggr: 0.3, push: 0 },
    { name: "Baines", how: "Slow to start, then relentless.", late: 1, hunt: 1, aggr: 0.6, push: 0.5 },
    { name: "Iyer", how: "Brakes later than is sensible.", wild: 1, hunt: 1, aggr: 0.85, push: 0.7, slip: 0.055 },
    { name: "Duval", how: "Never puts a wheel wrong.", flat: 1, clean: 1, aggr: 0.3, push: 0.1, slip: 3e-3 }
  ];
  function pickTrack(force) {
    const f = wall2.find((w) => w.id === force);
    if (f) return f;
    const n = /* @__PURE__ */ new Map();
    for (const p of online()) if (p.vote) n.set(p.vote, (n.get(p.vote) || 0) + 1);
    const top = Math.max(0, ...n.values()), pool = top ? wall2.filter((w) => n.get(w.id) === top) : wall2;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  function startRace(force) {
    hold(null);
    const w = pickTrack(force), track = buildTrack(w.pts, w.flip, w.start, w.m).track, humans = watch ? [] : online(), cars = [];
    for (const p of [...players.values()]) if (!p.ws) drop2(p);
    const order = [...humans].sort((a, b) => a.wins - b.wins || Math.random() - 0.5), nBots = Math.max(0, Math.min(MAX_PLAYERS, set.grid) - humans.length);
    const used = new Set(humans.map((p) => p.color)), spare = COLORS.map((_, i) => i).filter((i) => !used.has(i)), names = roster ? roster.map((n) => BOTS.find((b) => b.name === n)).filter(Boolean) : [...BOTS].sort(() => Math.random() - 0.5);
    for (let k = 0; k < nBots; k++) {
      const c = newCar(200 + k);
      const b = names[k];
      c.how = b.how;
      c.bot = { ...b, base: PACES[set.pace] * (1 - k * 7e-3), pace: 0.8, lane: b.guard ? 1.1 : (k % 5 - 2) * 0.5, react: b.jump ? 0 : 120 + Math.random() * 380, form: 0 };
      if (set.pace === "easy") {
        c.bot.aggr = (b.aggr ?? 0.4) * 0.45;
        c.bot.push = (b.push ?? 0.3) * 0.4;
      }
      c.name = b.name;
      c.color = spare[k];
      cars.push(c);
    }
    for (const p of order) {
      const c = newCar(p.id);
      c.name = p.name;
      c.color = p.color;
      c.bot = { base: 0.9, pace: 0.9, lane: 0, react: 0, tame: 1 };
      c.human = true;
      cars.push(c);
    }
    const practice = set.kind === "practice";
    cars.forEach((c, k) => {
      placeOnGrid(track, c, k);
      c.wet = set.time === "rain";
      c.pen = 0;
      c.cuts = 0;
      c.noted = 0;
      c.slot = k;
      c.auto = !c.human;
      c.stamp = c.at = 0;
      c.best = 0;
      c.last = 0;
      c.lap = 0;
      c.done = 0;
      c.stuck = 0;
      c.sb = c.sAt = 0;
      c.pbs = [0, 0, 0];
      c.laps = [];
      c.hist = [];
      c.top = 0;
      c.cut = false;
    });
    for (const p of humans) p.loaded = false;
    race = { id: ++raceNo, wallId: w.id, w, track, packed: packTrack(track), cars, laps: practice ? 999 : set.laps, practice, pens: set.pens && !practice, inc: [], pairs: /* @__PURE__ */ new Map(), met: /* @__PURE__ */ new Map(), time: set.time, goAt: 0, made: now2(), endAt: 0, ord: [], sbest: [0, 0, 0], fl: null };
    phase = "race";
    lobby();
    all(raceMsg());
  }
  const raceMsg = () => ({ t: "race", id: race.id, track: race.packed, name: race.w.name, country: race.w.country || "", by: race.w.by, color: race.w.color, wall: race.wallId, env: race.w.env, desc: race.w.desc || "", rec: race.w.rec ? { name: race.w.rec.name, ms: race.w.rec.ms, ghost: race.w.rec.ghost || null } : null, laps: race.laps, practice: race.practice, pens: race.pens, time: race.time, cars: race.cars.map((c) => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, slot: c.slot, how: c.how })) });
  function maybeGo() {
    if (!race || race.goAt || phase !== "race") return;
    const w = online().filter((p) => race.cars.some((c) => c.id === p.id) && !p.loaded);
    if (w.length && now2() - race.made < 15e3) return;
    race.goAt = now2() + (watch ? 400 : race.practice ? 5200 : 8200);
    for (const c of race.cars) c.at = race.goAt;
    all({ t: "go", at: race.goAt });
  }
  function carState(p, b) {
    if (!race || held2 || phase !== "race" || b.byteLength < 31) return;
    const v0 = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (v0.getUint8(0) !== 1) return;
    const c = race.cars.find((c2) => c2.id === p.id);
    if (!c || c.auto || c.done) return;
    const stamp = v0.getUint32(1, true), v = [5, 9, 13, 17, 21, 25].map((o) => v0.getFloat32(o, true));
    if (!v.every(Number.isFinite)) return;
    if (!race.goAt || now2() < race.goAt - 50) {
      c.at = now2();
      return;
    }
    const prev = c.prog, ps = c.stamp || race.goAt;
    [c.x, c.z, c.yaw, c.vx, c.vz, c.r] = v;
    c.steer = v0.getInt8(29) / 100;
    c.flags = v0.getUint8(30) & 127;
    c.stamp = Math.min(stamp, now2() + 5);
    c.at = now2();
    c.speed = c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw);
    locate(race.track, c);
    if (c.dist > 40) locate(race.track, c, true);
    passLine(c, prev, ps, c.stamp);
  }
  function passLine(c, prev, t0, t1) {
    const lapped = advance(race.track, c), L = race.track.len, S = L / 3;
    if (c.done) return;
    if (c.speed > c.top) c.top = c.speed;
    if (!c.cut && Math.abs(c.d) > race.track.w[c.i] + 1.7 && c.speed > 12 && c.prog > 0 && !(c.flags & F_SAFE)) {
      c.cut = true;
      const p2 = players.get(c.id);
      if (p2 && !c.auto) send(p2, { t: "cut" });
      strike(c);
    }
    for (let b = Math.floor(prev / S) + 1; b <= Math.floor(c.prog / S); b++) if (b >= 1 && b > c.sb) {
      const at2 = t0 + (t1 - t0) * Math.min(1, Math.max(0, (b * S - prev) / (c.prog - prev || 1))) - race.goAt, ms2 = Math.round(at2 - c.sAt), k = (b - 1) % 3;
      c.sAt = at2;
      c.sb = b;
      const top = !race.sbest[k] || ms2 < race.sbest[k], own = !c.pbs[k] || ms2 < c.pbs[k];
      if (top) race.sbest[k] = ms2;
      if (own) c.pbs[k] = ms2;
      all({ t: "sec", id: c.id, k, ms: ms2, c: top ? 2 : own ? 1 : 0 });
    }
    if (!lapped) return;
    const line = Math.floor(c.prog / L) * L;
    if (line / L <= c.lap) return;
    const at = t0 + (t1 - t0) * Math.min(1, Math.max(0, (line - prev) / (c.prog - prev || 1))) - race.goAt;
    const lap = at - c.last;
    c.lap++;
    c.last = at;
    const ok = !c.cut, ms = Math.round(lap);
    c.cut = false;
    c.laps.push(ok ? ms : -ms);
    if (ok && (!c.best || lap < c.best)) c.best = lap;
    const fl = ok && (!race.fl || ms < race.fl.ms);
    if (fl) race.fl = { id: c.id, ms };
    c.hist.push(standings().indexOf(c) + 1);
    const w = race.w, p = players.get(c.id);
    if (ok && p && !c.auto && (!w.rec || ms < w.rec.ms)) {
      w.rec = { name: c.name, ms, color: c.color, pid: c.id };
      send(p, { t: "record", id: w.id, ms });
      all(wallMsg(w));
    }
    all({ t: "lap", id: c.id, lap: c.lap, ms, ok, fl, total: Math.round(at) });
    if (c.lap >= race.laps && !c.done) {
      c.done = Math.round(at);
      c.auto = true;
      c.bot.pace = 0.72;
      c.bot.done = 1;
      const end = now2() + (c.human ? 45e3 : 7e4);
      if (!race.endAt || c.human && !race.humanIn && end < race.endAt) {
        race.endAt = end;
        all({ t: "closing", at: end });
      }
      if (c.human) race.humanIn = true;
    }
  }
  const total = (c) => c.done + c.pen * 1e3;
  function penalise(c, sec, why) {
    if (!race.pens || c.done && race.fin) return;
    c.pen += sec;
    all({ t: "pen", id: c.id, sec, why, pen: c.pen });
  }
  function strike(c) {
    if (!race.pens) return;
    c.cuts++;
    if (c.cuts === 3) all({ t: "warn", id: c.id });
    else if (c.cuts > 3) penalise(c, 5, "track limits");
  }
  function contact(a, b, h, at) {
    if (h.v < 5.5) return;
    const key = pairOf(a, b);
    if (at - (race.pairs.get(key) || -9e9) < 5e3) return;
    race.pairs.set(key, at);
    all({ t: "hit", a: a.id, b: b.id, v: Math.round(h.v) });
    if (Math.abs(h.f) < 1.6 || h.along < 4 || at - race.goAt < 7e3) return;
    const front = h.f > 0 ? a : b, rear = h.f > 0 ? b : a;
    race.inc.push({ at: at + 2e3, front, rear, v: h.along, u: front.speed, off: front.flags & F_OFF });
  }
  function watchContact(at) {
    if (!race.pens) return;
    const C = race.cars;
    for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
      const h = touch(C[i], C[j]);
      if (h && h.v > 5.5) contact(C[i], C[j], h, at);
    }
    while (race.inc.length && race.inc[0].at < at) {
      const q = race.inc.shift(), f = q.front;
      if (f.done || q.rear.done || q.off) continue;
      if (at - (q.rear.judged || -9e9) < 12e3) continue;
      if (f.flags & F_OFF && f.prog < q.rear.prog + 40 || f.speed < q.u * 0.5 && f.speed < safeHere(f) * 0.5 || q.v > 9 && f.prog < q.rear.prog) {
        q.rear.judged = at;
        penalise(q.rear, q.v > 15 ? 10 : 5, "causing a collision");
      }
    }
  }
  const safeHere = (c) => race.track.v[c.i];
  function knock(a, b, m) {
    if (![m.jx, m.jz, m.x, m.z].every(Number.isFinite) || Math.hypot(m.x - b.x, m.z - b.z) > 8) return;
    const key = pairOf(a, b), t = now2();
    if (t - (race.met.get(key) || -9e9) < 240) return;
    race.met.set(key, t);
    const l = Math.hypot(m.jx, m.jz), k = l > 45 ? 45 / l : 1;
    if (b.auto) shove(b, -m.jx * k, -m.jz * k, m.x, m.z);
    else {
      const p = players.get(b.id);
      if (p) send(p, { t: "shove", id: a.id, jx: -m.jx * k, jz: -m.jz * k, x: m.x, z: m.z });
    }
  }
  const pairOf = (a, b) => Math.min(a.id, b.id) * 1e3 + Math.max(a.id, b.id);
  function standings() {
    const o = [...race.cars].sort((a, b) => race.practice ? (a.best || 9e9) - (b.best || 9e9) || a.slot - b.slot : a.done && b.done ? total(a) - total(b) : a.done ? -1 : b.done ? 1 : b.prog - a.prog || a.slot - b.slot);
    return o;
  }
  function finish2() {
    if (!race.practice && race.cars.some((c) => c.done)) {
      for (const c of race.cars) if (!c.done) {
        const t = now2() - race.goAt;
        c.done = Math.round(t + Math.max(0.1, race.laps * race.track.len - c.prog) / Math.max(15, c.prog / t * 1e3) * 1e3);
        c.proj = true;
      }
    }
    const o = standings();
    phase = "results";
    const w = o.find((c) => c.done && c.human && !c.proj) && o[0].human ? players.get(o[0].id) : null;
    if (w) w.wins++;
    race.results = { t: "results", name: race.w.name, country: race.w.country || "", rows: o.map((c, k) => ({ id: c.id, name: c.name, color: c.color, bot: !c.human, pos: k + 1, total: c.done && total(c), proj: c.proj, pen: c.pen, best: Math.round(c.best), lap: c.lap, laps: c.laps, hist: c.hist, top: Math.round(c.top * 3.6), slot: c.slot + 1 })) };
    all(race.results);
    lobby();
  }
  let simT = time(), sendT = 0, slowT = 0;
  const bytes = new Uint8Array(6 + MAX_PLAYERS * 27), buf = new DataView(bytes.buffer);
  function tick() {
    if (held2) return;
    const t = time();
    if (t - simT > 250) simT = t - 250;
    while (t - simT >= STEP * 1e3) {
      simT += STEP * 1e3;
      if (race && phase !== "lobby" && race.goAt && simT >= race.goAt) simulate(simT);
    }
    if (race && phase !== "lobby" && t - sendT >= 1e3 / SEND_HZ - 2) {
      sendT = t;
      snapshot();
    }
    if (race && phase === "race" && t - slowT > 250) {
      slowT = t;
      maybeGo();
      const o = standings(), L = race.track.len, ord = o.map((c) => [c.id, c.lap, Math.round(c.prog), c.done, c.pen, Math.round(c.best || 0)]);
      all({ t: "ord", o: ord });
      const hum = race.cars.filter((c) => c.human), cars0 = () => race.cars;
      if (race.goAt && !(race.practice && hum.some((c) => players.get(c.id)?.ws)) && ((hum.length ? hum : cars0()).every((c) => c.done || c.human && !players.get(c.id)?.ws) || race.endAt && now2() > race.endAt)) {
        if (!race.fin) race.fin = now2() + 2500;
        else if (now2() > race.fin) finish2();
      }
    }
  }
  function simulate(at) {
    const { track, cars } = race;
    const seen = cars.map((c) => {
      if (c.auto) return c;
      const g = c.ghost ||= newCar(c.id), a = Math.min(0.15, Math.max(0, (at - c.stamp) / 1e3));
      if (!c.stamp) return c;
      Object.assign(g, { x: c.x + c.vx * a, z: c.z + c.vz * a, vx: c.vx, vz: c.vz, yaw: c.yaw + c.r * a, y: c.y, d: c.d, speed: c.speed, auto: false, of: c });
      return g;
    });
    for (const c of cars) {
      if (!c.auto) {
        if (now2() - c.at > 1500) c.auto = true;
        else continue;
      }
      const b = c.bot, since = at - race.goAt, frac = c.prog / (race.laps * track.len), prev = c.prog;
      if (!c.done) b.pace = b.base * (1 + (b.late ? -0.02 + 0.05 * Math.max(0, frac) : 0) + (b.wild ? 0.025 * Math.sin(since / 5200 + c.slot * 2) + 0.012 : 0) + (b.flat ? 6e-3 : 0) + (b.form || 0));
      if (!c.human && c.lap !== b.lapSeen) {
        b.lapSeen = c.lap;
        b.form = b.flat ? 0 : Math.max(-0.012, Math.min(0.012, (b.form || 0) + (Math.random() - 0.5) * 0.014));
      }
      const inp = botInput(track, c, b, seen);
      if (since < b.react) inp.throttle = 0;
      else if (b.jump && since < 3500) inp.throttle = 1;
      stepCar(track, c, inp, STEP, towFrom(c, seen) * (b.hunt ? 1.25 : 1));
      c.stuck = Math.abs(c.speed) < 2.5 || Math.sin(c.yaw) * c.cx + Math.cos(c.yaw) * c.cz < -0.1 ? c.stuck + STEP : Math.max(0, c.stuck - STEP * 2);
      if (c.stuck > 2.2) {
        recover(track, c);
        c.stuck = 0;
      }
      c.stamp = Math.round(at);
      passLine(c, prev, at - STEP * 1e3, at);
    }
    for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
      const a = cars[i], b = cars[j];
      if (!a.auto && !b.auto) continue;
      const A = a.auto ? a : seen[i], B = b.auto ? b : seen[j], key = pairOf(a, b), fresh = at - (race.met.get(key) || -9e9) < 240, h = collide(A, B, a.auto, b.auto, fresh && !(a.auto && b.auto));
      if (!h || a.auto && b.auto || fresh || h.v < 1.2) continue;
      race.met.set(key, at);
      const hum = a.auto ? b : a, sg = a.auto ? -1 : 1, p = players.get(hum.id);
      if (p) send(p, { t: "shove", id: a.auto ? a.id : b.id, jx: h.jx * sg, jz: h.jz * sg, x: h.x, z: h.z });
    }
    for (const c of cars) if (c.auto) locate(track, c);
    watchContact(at);
  }
  function snapshot() {
    buf.setUint8(0, 2);
    buf.setUint32(1, now2(), true);
    buf.setUint8(5, race.cars.length);
    let o = 6;
    for (const c of race.cars) {
      buf.setUint8(o, c.id);
      buf.setUint32(o + 1, c.stamp || 0, true);
      buf.setFloat32(o + 5, c.x, true);
      buf.setFloat32(o + 9, c.z, true);
      buf.setFloat32(o + 13, c.yaw, true);
      buf.setInt16(o + 17, Math.round(c.vx * 100), true);
      buf.setInt16(o + 19, Math.round(c.vz * 100), true);
      buf.setInt16(o + 21, Math.round(Math.max(-9, Math.min(9, c.r)) * 3e3), true);
      buf.setInt8(o + 23, Math.round(c.steer * 100));
      buf.setUint8(o + 24, c.flags & 127 | (c.auto ? F_AUTO : 0));
      buf.setUint16(o + 25, c.i, true);
      o += 27;
    }
    const out = bytes.slice(0, o);
    for (const p of players.values()) if (p.ws?.open && !(p.ws.queued > 2e4)) p.ws.send(out);
  }
  return api;
}

// src/shared/hub.js
var sessions = /* @__PURE__ */ new Set();
var rooms = /* @__PURE__ */ new Map();
var dirty = /* @__PURE__ */ new Set();
var opt = { urls: () => [], main: true, life: 0 };
var nextId = 1;
var inst = Math.random().toString(36).slice(2, 10);
var tell = (s, o) => {
  if (s.ws.open) s.ws.send(JSON.stringify(o));
};
var byToken = (t) => {
  for (const s of sessions) if (s.token === t) return s;
};
var byId = (id) => {
  for (const s of sessions) if (s.id === id) return s;
};
function startHub(o) {
  opt = { ...opt, ...o };
  setInterval(() => {
    for (const r of rooms.values()) r.tick();
  }, 4);
  setInterval(() => {
    if (dirty.size) publish();
    dirty.clear();
  }, 400);
  setInterval(() => {
    for (const s of [...sessions]) if (now() - s.seen > 25e3) s.ws.close();
    for (const r of [...rooms.values()]) if (!r.main && r.idle > 2e4) {
      r.close();
      rooms.delete(r.code);
      dirty.add(r.group);
    }
  }, 5e3);
}
function openRoom(group, name, main = false, by = null) {
  if (rooms.size >= 300) return null;
  let code;
  do
    code = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.random() * 24 | 0]).join("");
  while (rooms.has(code));
  const r = createRoom({ code, name, group, main }, { urls: opt.urls, onChange: () => dirty.add(group), onKick: (token) => {
    const s = byToken(token);
    if (s) toHall(s, "You were removed from the room.");
  } });
  r.by = by;
  r.near = by?.near || "";
  rooms.set(code, r);
  return r;
}
var mainRoom = (group) => {
  for (const r of rooms.values()) if (r.main && r.group === group) return r;
  return openRoom(group, "Main room", true);
};
function put(s, r) {
  if (s.room === r) return true;
  const was = s.room;
  if (r.full() && !r.holds(s.token)) return false;
  if (was) {
    s.room = null;
    was.leave(s, true);
  }
  drop(s);
  s.room = r;
  if (!r.enter(s)) {
    s.room = null;
    return false;
  }
  dirty.add(s.group);
  return true;
}
function toHall(s, msg) {
  const r = s.room;
  s.room = null;
  if (r) r.leave(s, true);
  tell(s, { t: "hallway", msg });
  hallFor(s);
  dirty.add(s.group);
}
function drop(s) {
  for (const q of sessions) if (q.asked?.has(s.id)) {
    q.asked.delete(s.id);
    tell(q, { t: "unask", id: s.id });
  }
}
var status = (s) => !s.room ? "free" : s.room.phase === "lobby" ? "room" : "racing";
function view(group, near) {
  const listed = (r) => r.group === group || near && r.near === near && r.by?.visible;
  return {
    people: [...sessions].filter((s) => s.group === group && s.visible).slice(0, 80).map((s) => ({ id: s.id, name: s.name, color: s.color, state: status(s), room: s.room?.code || "" })),
    rooms: [...rooms.values()].filter((r) => listed(r) && r.count).sort((a, b) => (b.group === group) - (a.group === group)).slice(0, 40).map((r) => ({ code: r.code, name: r.name, n: r.count, phase: r.phase, full: r.full(), near: r.group !== group }))
  };
}
var hallMsg = (s, v) => ({ t: "hall", me: s.id, visible: s.visible, people: v.people, rooms: v.rooms });
var hallFor = (s) => tell(s, hallMsg(s, view(s.group, s.near)));
function publish() {
  const made = /* @__PURE__ */ new Map(), towns = new Set([...sessions].filter((s) => dirty.has(s.group)).map((s) => s.near).filter(Boolean));
  for (const s of sessions) if ((dirty.has(s.group) || towns.has(s.near)) && status(s) !== "racing") {
    const k = s.group + "|" + s.near;
    if (!made.has(k)) made.set(k, view(s.group, s.near));
    tell(s, hallMsg(s, made.get(k)));
  }
}
function join(ws, group, near = "") {
  let me = null;
  const born = { seen: now() };
  const timer = setTimeout(() => {
    if (!me) ws.close();
  }, 3e4);
  return {
    message(data, bin) {
      (me || born).seen = now();
      if (bin) {
        me?.room?.state(me, data);
        return;
      }
      let m;
      try {
        m = JSON.parse(data);
      } catch {
        return;
      }
      if (!m || typeof m !== "object") return;
      if (m.t === "ping") return ws.send(JSON.stringify({ t: "pong", c: m.c, s: me?.room ? me.room.now() : now() }));
      if (m.t === "probe") return ws.send(JSON.stringify({ t: "inst", inst }));
      if (m.t === "hello") {
        if (!me) me = hello(m);
        return;
      }
      if (me && sessions.has(me)) try {
        handle(me, m);
      } catch (e) {
        console.error("Ignored a bad message:", e.message);
      }
    },
    close() {
      clearTimeout(timer);
      if (!me || !sessions.delete(me)) return;
      const r = me.room;
      me.room = null;
      drop(me);
      if (r) r.leave(me, false);
      dirty.add(me.group);
    }
  };
  function hello(m) {
    const token = clean(m.token, 60) || String(Math.random()), old = byToken(token);
    const s = { id: nextId++, token, group, near, ws, name: clean(m.name, 12) || "Racer", color: Number.isInteger(m.color) ? m.color : nextId % 10, room: null, player: null, visible: m.visible !== false, seen: now(), asked: /* @__PURE__ */ new Map(), mute: /* @__PURE__ */ new Map() };
    if (old) {
      sessions.delete(old);
      drop(old);
      if (!m.swap) tell(old, { t: "replaced" });
      const r2 = old.room;
      old.room = null;
      if (r2 && !m.resume) r2.leave(old, false);
      old.player = null;
      old.ws.close();
    }
    sessions.add(s);
    tell(s, { t: "hi", id: s.id, inst, life: opt.life });
    dirty.add(group);
    const want = String(m.room || "").toUpperCase(), seat = [...rooms.values()].find((r2) => r2.holds(token)), r = seat || rooms.get(want) || opt.main && mainRoom(group);
    if (seat && m.resume === seat.code) {
      s.room = seat;
      seat.resume(s, m.race);
      hallFor(s);
      return s;
    }
    if (r && put(s, r)) return s;
    if (r) tell(s, { t: "full" });
    hallFor(s);
    tell(s, { t: "hallway", miss: !r && !!want, msg: r ? "That room is full. Open another one." : want ? "That room has closed." : "" });
    return s;
  }
}
function handle(s, m) {
  switch (m.t) {
    case "me":
      if (m.name) s.name = clean(m.name, 12) || s.name;
      if (Number.isInteger(m.color)) s.color = m.color;
      dirty.add(s.group);
      break;
    // the room hears about it too
    case "visible":
      s.visible = !!m.on;
      dirty.add(s.group);
      return hallFor(s);
    case "open": {
      const r = openRoom(s.group, `${s.name}'s room`, false, s);
      if (r) put(s, r);
      return;
    }
    case "enter": {
      const r = rooms.get(String(m.code || "").toUpperCase().trim());
      if (!r) return tell(s, { t: "toast", msg: "No room with that code." });
      if (!put(s, r)) tell(s, { t: "toast", msg: "That room is full." });
      return;
    }
    case "exit":
      return s.room ? toHall(s, "") : void 0;
    case "challenge": {
      const q = byId(m.id);
      if (!q || q === s || q.group !== s.group || !q.visible) return tell(s, { t: "toast", msg: "They have left." });
      if (status(q) === "racing") return tell(s, { t: "toast", msg: `${q.name} is racing. Try again after.` });
      if (status(s) === "racing" || s.room && s.room === q.room) return;
      if ((q.mute.get(s.token) || 0) > now() || q.asked.size >= 5) return tell(s, { t: "toast", msg: `${q.name} is not taking challenges right now.` });
      if (q.asked.has(s.id) || now() - (s.lastAsk || -9e9) < 800) return;
      s.lastAsk = now();
      const at = now();
      q.asked.set(s.id, at);
      tell(q, { t: "challenged", id: s.id, name: s.name, color: s.color, room: s.room && !s.room.main ? s.room.name : "" });
      tell(s, { t: "toast", msg: `Challenge sent to ${q.name}.` });
      setTimeout(() => {
        if (q.asked.get(s.id) === at) {
          q.asked.delete(s.id);
          tell(q, { t: "unask", id: s.id });
          tell(s, { t: "toast", msg: `${q.name} did not answer.` });
        }
      }, 25e3);
      return;
    }
    case "answer": {
      if (!s.asked.delete(m.id)) return;
      const q = byId(m.id);
      if (!q) return tell(s, { t: "toast", msg: "They have left." });
      if (!m.yes) {
        s.mute.set(q.token, now() + 6e4);
        return tell(q, { t: "toast", msg: `${s.name} said not now.` });
      }
      if (status(q) === "racing") return tell(s, { t: "toast", msg: `${q.name} already started a race.` });
      let r = q.room && !q.room.main && !q.room.full() ? q.room : null;
      if (!r) {
        r = openRoom(q.group, `${q.name} vs ${s.name}`);
        if (!r) return;
        r.invite();
        put(q, r);
      }
      put(s, r);
      return;
    }
  }
  s.room?.message(s, m);
}

// src/server/sockets.js
import net from "node:net";

// node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/server/sockets.js
function attach(server2, { vercel = false } = {}) {
  const PUBLIC2 = process.env.PUBLIC === "1" || vercel, HOPS = +process.env.PROXY_HOPS || 0, IPH = (process.env.CLIENT_IP_HEADER || (vercel ? "x-real-ip" : "")).toLowerCase();
  function groupOf(q) {
    if (!PUBLIC2) return "lan";
    let ip = q.socket.remoteAddress || "";
    if (IPH && q.headers[IPH]) ip = String(q.headers[IPH]);
    else if (HOPS) {
      const l = String(q.headers["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
      ip = l[l.length - HOPS] || ip;
    }
    ip = ip.trim().replace(/^::ffff:/i, "");
    if (net.isIPv6(ip)) {
      const [a, b = ""] = ip.split("%")[0].split("::"), h = a ? a.split(":") : [], t = b ? b.split(":") : [];
      ip = [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t].slice(0, 4).map((x) => parseInt(x, 16).toString(16)).join(":");
    }
    return "net:" + ip;
  }
  const nearOf = (q) => {
    if (!vercel) return "";
    const c = q.headers["x-vercel-ip-city"], k = q.headers["x-vercel-ip-country"];
    return c && k ? `${k}:${c}` : "";
  };
  const wss = new import_websocket_server.default({ noServer: true, maxPayload: 65536, perMessageDeflate: false });
  server2.on("upgrade", (q, s, h) => {
    if (!/^\/(api\/)?ws$/.test(q.url.split("?")[0]) || wss.clients.size >= 2e3) return s.destroy();
    s.setNoDelay(true);
    wss.handleUpgrade(q, s, h, (ws) => {
      const c = join({ send: (d) => ws.send(d), close: () => ws.close(), get open() {
        return ws.readyState === 1;
      }, get queued() {
        return ws.bufferedAmount;
      } }, groupOf(q), nearOf(q));
      ws.on("message", (d, bin) => c.message(bin ? d : d.toString(), bin));
      ws.on("close", c.close);
      ws.on("error", () => {
      });
    });
  });
  const pipes = /* @__PURE__ */ new Map();
  function http2(q, r) {
    const u = new URL(q.url, "http://x"), id = u.searchParams.get("s") || "";
    if (!/^\/(api\/)?ws$/.test(u.pathname) || !/^[\w-]{16,60}$/.test(id)) return false;
    if (q.method === "GET") {
      if (pipes.has(id) || pipes.size > 1e3) {
        r.writeHead(409);
        r.end();
        return true;
      }
      r.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" });
      r.write(":" + " ".repeat(2048) + "\n\n");
      let open = true;
      const c = join({ send: (d) => {
        if (open) r.write(typeof d === "string" ? `data: ${d}

` : `event: b
data: ${Buffer.from(d.buffer, d.byteOffset, d.byteLength).toString("base64")}

`);
      }, close: () => r.end(), get open() {
        return open;
      }, get queued() {
        return r.writableLength;
      } }, groupOf(q), nearOf(q));
      pipes.set(id, c);
      const end = () => {
        if (!open) return;
        open = false;
        pipes.delete(id);
        c.close();
      };
      r.on("close", end);
      return true;
    }
    if (q.method === "POST") {
      const c = pipes.get(id);
      if (!c) {
        r.writeHead(410);
        r.end();
        return true;
      }
      let b = "";
      q.setEncoding("utf8");
      q.on("data", (d) => {
        b += d;
        if (b.length > 65536) q.destroy();
      });
      q.on("end", () => {
        for (const l of b.split("\n")) if (l) l[0] === "{" ? c.message(l, false) : c.message(Buffer.from(l, "base64"), true);
        r.writeHead(204);
        r.end();
      });
      return true;
    }
    return false;
  }
  return { PUBLIC: PUBLIC2, http: http2 };
}

// src/server/main.js
var sea = typeof __EMBED__ === "undefined" ? null : __EMBED__();
var PACKED = sea && JSON.parse(sea.getAsset("files.json", "utf8"));
var ROOT = PACKED ? "" : path.join(path.dirname(fileURLToPath(import.meta.url)), "public");
var WANT = +(process.env.PORT || process.argv[2]) || 4455;
var MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".mp3": "audio/mpeg", ".wasm": "application/wasm", ".json": "application/json", ".webmanifest": "application/manifest+json" };
var files = /* @__PURE__ */ new Map();
for (const f of PACKED || fs.readdirSync(ROOT)) {
  const body = PACKED ? Buffer.from(sea.getRawAsset(f)) : fs.readFileSync(path.join(ROOT, f)), ext = path.extname(f);
  files.set("/" + f, { body, type: MIME[ext] || "application/octet-stream", gz: /\.(js|css|html|svg|json|wasm)$/.test(f) ? zlib.gzipSync(body, { level: f.endsWith(".wasm") ? 5 : 9 }) : null });
}
files.set("/", files.get("/index.html"));
var server = http.createServer((q, r) => {
  if (/^\/ws\?/.test(q.url) && on.http(q, r)) return;
  const f = files.get(q.url.split("?")[0]);
  if (!f) {
    r.writeHead(404);
    return r.end("Not found");
  }
  const h = { "Content-Type": f.type, "Cache-Control": /font|audio|wasm|octet/.test(f.type) ? "max-age=604800" : "no-cache" };
  if (f.gz && /gzip/.test(q.headers["accept-encoding"] || "")) {
    h["Content-Encoding"] = "gzip";
    r.writeHead(200, h);
    r.end(f.gz);
  } else {
    r.writeHead(200, h);
    r.end(f.body);
  }
});
function addresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) for (const a of list) {
    if (a.family !== "IPv4" || a.internal || a.address.startsWith("169.254.")) continue;
    let score = 0;
    if (/virtual|vmware|vethernet|wsl|docker|hyper-v|tailscale|zerotier|vpn|^br-|^veth|^utun|^tun/i.test(name) || /^192\.168\.56\./.test(a.address)) score -= 10;
    if (/wi-?fi|wlan|wireless|^en0/i.test(name)) score += 5;
    if (/hotspot|local area connection\*/i.test(name) || a.address === "192.168.137.1") score += 6;
    if (/^192\.168\./.test(a.address)) score += 2;
    out.push({ ip: a.address, score });
  }
  return out.sort((a, b) => b.score - a.score).map((a) => a.ip);
}
var port = WANT;
var urls = () => {
  const a = addresses();
  return (a.length ? a : ["localhost"]).map((ip) => `http://${ip}:${port}`);
};
var on = attach(server);
var { PUBLIC } = on;
function openFirewall() {
  const net2 = ['delete rule name=all program="' + process.execPath + '"', 'delete rule name="Chalk GP"', 'add rule name="Chalk GP" dir=in action=allow protocol=TCP localport=4455-4465 remoteip=localsubnet profile=any'].map((a) => "netsh advfirewall firewall " + a).join(" & ");
  const c = spawn("powershell.exe", ["-NoProfile", "-Command", `Start-Process cmd.exe -Verb RunAs -WindowStyle Hidden -ArgumentList '/c ${net2.replace(/'/g, "''")}'`], { stdio: "ignore" });
  console.log("  Windows will ask for permission. Choose Yes, then reload the page on the phone.\n");
  c.on("error", () => console.log("  Could not open the Windows prompt.\n"));
  c.on("exit", (k) => console.log(k ? "  Nothing was changed.\n" : "  Done. Devices on this Wi-Fi can reach the game now.\n"));
}
function keys() {
  if (process.platform !== "win32" || !process.stdin.isTTY) return;
  console.log("  Phone can't open the page? Press F here to let it through the Windows firewall.\n");
  process.stdin.setRawMode(true);
  process.stdin.resume();
  process.stdin.on("data", (d) => {
    const k = d.toString().toLowerCase();
    if (k === "f") openFirewall();
    else if (k === "") process.exit(0);
  });
}
function banner() {
  const u = urls(), q = (0, import_qrcode_generator.default)(0, "L");
  q.addData(u[0]);
  q.make();
  const n = q.getModuleCount(), dark = (r, c) => r >= 0 && c >= 0 && r < n && c < n && q.isDark(r, c);
  let s = "";
  for (let r = -2; r < n + 2; r += 2) {
    s += "   ";
    for (let c = -2; c < n + 2; c++) {
      const a = dark(r, c), b = dark(r + 1, c);
      s += a && b ? " " : a ? "\u2584" : b ? "\u2580" : "\u2588";
    }
    s += "\n";
  }
  console.log(`
  CHALK GP is running.

  Everyone on this Wi-Fi: scan the code, or open

     ${u[0]}

${s}`);
  if (u.length > 1) console.log("  If that address does not load, try:\n" + u.slice(1).map((x) => "     " + x).join("\n") + "\n");
  console.log("  They tap Play friends, and you will see each other.\n  Playing on this computer too? Open the same address here.\n  Keep this window open while you play. Ctrl+C stops the game.\n");
}
server.on("error", (e) => {
  if (e.code === "EADDRINUSE" && !PUBLIC && port < WANT + 10) server.listen(++port, "0.0.0.0");
  else {
    console.error("\n  Could not start: " + e.message + "\n  Press Enter to close.");
    process.stdin.resume();
    process.stdin.once("data", () => process.exit(1));
  }
});
function openBrowser() {
  const u = `http://localhost:${port}`, [cmd, args] = process.platform === "win32" ? [path.join(process.env.SystemRoot || "C:\\Windows", "explorer.exe"), [u]] : process.platform === "darwin" ? ["open", [u]] : ["xdg-open", [u]];
  try {
    const c = spawn(cmd, args, { stdio: "ignore", detached: true });
    c.on("error", () => {
    });
    c.unref();
  } catch {
  }
}
server.on("listening", () => {
  startHub({ urls: PUBLIC ? () => [] : urls, main: process.env.MAIN_ROOM === "1" });
  if (PUBLIC) return console.log(`Chalk GP is running in website mode on port ${port}.`);
  banner();
  keys();
  if (!process.env.NO_OPEN) openBrowser();
});
server.listen(port, "0.0.0.0");
