var AEToolkitLibraryRoot = "";
// Capture the extension location while this file is loaded, not during later evalScript calls.
var AEToolkitHostDirectory = (typeof $ !== "undefined" && $.fileName && typeof File !== "undefined") ? new File($.fileName).parent.fsName : "";
function aetoolkitCepResolveGuideAsset(path) {
    if (String(path).indexOf("library:") === 0) {
        var relative = String(path).substring(8);
        if (!relative || /(^|[\\\/])\.\.([\\\/]|$)/.test(relative) || aetoolkitCepIsAbsolutePath(relative)) throw new Error("Invalid library guide path.");
        return new File((AEToolkitLibraryRoot ? aetoolkitCepCheckerLibraryRoot(AEToolkitLibraryRoot).fsName : aetoolkitCepDataFolder().fsName) + "/" + relative);
    }
    if (String(path).indexOf("bundled:") !== 0) return new File(path);
    var name = String(path).substring(8);
    if (!/^[a-zA-Z0-9_.-]+$/.test(name) || name.indexOf("..") !== -1 || !AEToolkitHostDirectory) throw new Error("Invalid bundled guide path.");
    return new File(AEToolkitHostDirectory + "/guide-assets/" + name);
}
// Bundled ES3 JSON support. Private namespace: never depends on another panel defining JSON.
// Source: https://github.com/douglascrockford/JSON-js/blob/master/json2.js (2023-05-10, public domain)
var AEToolkitJSON = (function () {
var JSON = {};
//  json2.js
//  2023-05-10
//  Public Domain.
//  NO WARRANTY EXPRESSED OR IMPLIED. USE AT YOUR OWN RISK.

//  USE YOUR OWN COPY. IT IS EXTREMELY UNWISE TO LOAD CODE FROM SERVERS YOU DO
//  NOT CONTROL.

//  This file creates a global JSON object containing two methods: stringify
//  and parse. This file provides the ES5 JSON capability to ES3 systems.
//  If a project might run on IE8 or earlier, then this file should be included.
//  This file does nothing on ES5 systems.

//      JSON.stringify(value, replacer, space)
//          value       any JavaScript value, usually an object or array.
//          replacer    an optional parameter that determines how object
//                      values are stringified for objects. It can be a
//                      function or an array of strings.
//          space       an optional parameter that specifies the indentation
//                      of nested structures. If it is omitted, the text will
//                      be packed without extra whitespace. If it is a number,
//                      it will specify the number of spaces to indent at each
//                      level. If it is a string (such as "\t" or "&nbsp;"),
//                      it contains the characters used to indent at each level.
//          This method produces a JSON text from a JavaScript value.
//          When an object value is found, if the object contains a toJSON
//          method, its toJSON method will be called and the result will be
//          stringified. A toJSON method does not serialize: it returns the
//          value represented by the name/value pair that should be serialized,
//          or undefined if nothing should be serialized. The toJSON method
//          will be passed the key associated with the value, and this will be
//          bound to the value.

//          For example, this would serialize Dates as ISO strings.

//              Date.prototype.toJSON = function (key) {
//                  function f(n) {
//                      // Format integers to have at least two digits.
//                      return (n < 10)
//                          ? "0" + n
//                          : n;
//                  }
//                  return this.getUTCFullYear()   + "-" +
//                       f(this.getUTCMonth() + 1) + "-" +
//                       f(this.getUTCDate())      + "T" +
//                       f(this.getUTCHours())     + ":" +
//                       f(this.getUTCMinutes())   + ":" +
//                       f(this.getUTCSeconds())   + "Z";
//              };

//          You can provide an optional replacer method. It will be passed the
//          key and value of each member, with this bound to the containing
//          object. The value that is returned from your method will be
//          serialized. If your method returns undefined, then the member will
//          be excluded from the serialization.

//          If the replacer parameter is an array of strings, then it will be
//          used to select the members to be serialized. It filters the results
//          such that only members with keys listed in the replacer array are
//          stringified.

//          Values that do not have JSON representations, such as undefined or
//          functions, will not be serialized. Such values in objects will be
//          dropped; in arrays they will be replaced with null. You can use
//          a replacer function to replace those with JSON values.

//          JSON.stringify(undefined) returns undefined.

//          The optional space parameter produces a stringification of the
//          value that is filled with line breaks and indentation to make it
//          easier to read.

//          If the space parameter is a non-empty string, then that string will
//          be used for indentation. If the space parameter is a number, then
//          the indentation will be that many spaces.

//          Example:

//          text = JSON.stringify(["e", {pluribus: "unum"}]);
//          // text is '["e",{"pluribus":"unum"}]'

//          text = JSON.stringify(["e", {pluribus: "unum"}], null, "\t");
//          // text is '[\n\t"e",\n\t{\n\t\t"pluribus": "unum"\n\t}\n]'

//          text = JSON.stringify([new Date()], function (key, value) {
//              return this[key] instanceof Date
//                  ? "Date(" + this[key] + ")"
//                  : value;
//          });
//          // text is '["Date(---current time---)"]'

//      JSON.parse(text, reviver)
//          This method parses a JSON text to produce an object or array.
//          It can throw a SyntaxError exception.

//          The optional reviver parameter is a function that can filter and
//          transform the results. It receives each of the keys and values,
//          and its return value is used instead of the original value.
//          If it returns what it received, then the structure is not modified.
//          If it returns undefined then the member is deleted.

//          Example:

//          // Parse the text. Values that look like ISO date strings will
//          // be converted to Date objects.

//          myData = JSON.parse(text, function (key, value) {
//              var a;
//              if (typeof value === "string") {
//                  a =
//   /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}(?:\.\d*)?)Z$/.exec(value);
//                  if (a) {
//                      return new Date(Date.UTC(
//                         +a[1], +a[2] - 1, +a[3], +a[4], +a[5], +a[6]
//                      ));
//                  }
//                  return value;
//              }
//          });

//          myData = JSON.parse(
//              "[\"Date(09/09/2001)\"]",
//              function (key, value) {
//                  var d;
//                  if (
//                      typeof value === "string"
//                      && value.slice(0, 5) === "Date("
//                      && value.slice(-1) === ")"
//                  ) {
//                      d = new Date(value.slice(5, -1));
//                      if (d) {
//                          return d;
//                      }
//                  }
//                  return value;
//              }
//          );

//  This is a reference implementation. You are free to copy, modify, or
//  redistribute.

/*jslint
    eval, for, this
*/

/*property
    JSON, apply, call, charCodeAt, getUTCDate, getUTCFullYear, getUTCHours,
    getUTCMinutes, getUTCMonth, getUTCSeconds, hasOwnProperty, join,
    lastIndex, length, parse, prototype, push, replace, slice, stringify,
    test, toJSON, toString, valueOf
*/


// Create a JSON object only if one does not already exist. We create the
// methods in a closure to avoid creating global variables.

if (typeof JSON !== "object") {
    JSON = {};
}

(function () {
    "use strict";

    var rx_one = /^[\],:{}\s]*$/;
    var rx_two = /\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{4})/g;
    var rx_three = /"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g;
    var rx_four = /(?:^|:|,)(?:\s*\[)+/g;
    var rx_escapable = /[\\"\u0000-\u001f\u007f-\u009f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
    var rx_dangerous = /[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;

    function f(n) {
        // Format integers to have at least two digits.
        return (n < 10)
            ? "0" + n
            : n;
    }

    function this_value() {
        return this.valueOf();
    }

    if (typeof Date.prototype.toJSON !== "function") {

        Date.prototype.toJSON = function () {

            return isFinite(this.valueOf())
                ? (
                    this.getUTCFullYear()
                    + "-"
                    + f(this.getUTCMonth() + 1)
                    + "-"
                    + f(this.getUTCDate())
                    + "T"
                    + f(this.getUTCHours())
                    + ":"
                    + f(this.getUTCMinutes())
                    + ":"
                    + f(this.getUTCSeconds())
                    + "Z"
                )
                : null;
        };

        Boolean.prototype.toJSON = this_value;
        Number.prototype.toJSON = this_value;
        String.prototype.toJSON = this_value;
    }

    var gap;
    var indent;
    var meta;
    var rep;


    function quote(string) {

// If the string contains no control characters, no quote characters, and no
// backslash characters, then we can safely slap some quotes around it.
// Otherwise we must also replace the offending characters with safe escape
// sequences.

        rx_escapable.lastIndex = 0;
        return rx_escapable.test(string)
            ? "\"" + string.replace(rx_escapable, function (a) {
                var c = meta[a];
                return typeof c === "string"
                    ? c
                    : "\\u" + ("0000" + a.charCodeAt(0).toString(16)).slice(-4);
            }) + "\""
            : "\"" + string + "\"";
    }


    function str(key, holder) {

// Produce a string from holder[key].

        var i;          // The loop counter.
        var k;          // The member key.
        var v;          // The member value.
        var length;
        var mind = gap;
        var partial;
        var value = holder[key];

// If the value has a toJSON method, call it to obtain a replacement value.

        if (
            value
            && typeof value === "object"
            && typeof value.toJSON === "function"
        ) {
            value = value.toJSON(key);
        }

// If we were called with a replacer function, then call the replacer to
// obtain a replacement value.

        if (typeof rep === "function") {
            value = rep.call(holder, key, value);
        }

// What happens next depends on the value's type.

        switch (typeof value) {
        case "string":
            return quote(value);

        case "number":

// JSON numbers must be finite. Encode non-finite numbers as null.

            return (isFinite(value))
                ? String(value)
                : "null";

        case "boolean":
        case "null":

// If the value is a boolean or null, convert it to a string. Note:
// typeof null does not produce "null". The case is included here in
// the remote chance that this gets fixed someday.

            return String(value);

// If the type is "object", we might be dealing with an object or an array or
// null.

        case "object":

// Due to a specification blunder in ECMAScript, typeof null is "object",
// so watch out for that case.

            if (!value) {
                return "null";
            }

// Make an array to hold the partial results of stringifying this object value.

            gap += indent;
            partial = [];

// Is the value an array?

            if (Object.prototype.toString.apply(value) === "[object Array]") {

// The value is an array. Stringify every element. Use null as a placeholder
// for non-JSON values.

                length = value.length;
                for (i = 0; i < length; i += 1) {
                    partial[i] = str(i, value) || "null";
                }

// Join all of the elements together, separated with commas, and wrap them in
// brackets.

                v = partial.length === 0
                    ? "[]"
                    : gap
                        ? (
                            "[\n"
                            + gap
                            + partial.join(",\n" + gap)
                            + "\n"
                            + mind
                            + "]"
                        )
                        : "[" + partial.join(",") + "]";
                gap = mind;
                return v;
            }

// If the replacer is an array, use it to select the members to be stringified.

            if (rep && typeof rep === "object") {
                length = rep.length;
                for (i = 0; i < length; i += 1) {
                    if (typeof rep[i] === "string") {
                        k = rep[i];
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (
                                (gap)
                                    ? ": "
                                    : ":"
                            ) + v);
                        }
                    }
                }
            } else {

// Otherwise, iterate through all of the keys in the object.

                for (k in value) {
                    if (Object.prototype.hasOwnProperty.call(value, k)) {
                        v = str(k, value);
                        if (v) {
                            partial.push(quote(k) + (
                                (gap)
                                    ? ": "
                                    : ":"
                            ) + v);
                        }
                    }
                }
            }

// Join all of the member texts together, separated with commas,
// and wrap them in braces.

            v = partial.length === 0
                ? "{}"
                : gap
                    ? "{\n" + gap + partial.join(",\n" + gap) + "\n" + mind + "}"
                    : "{" + partial.join(",") + "}";
            gap = mind;
            return v;
        }
    }

// If the JSON object does not yet have a stringify method, give it one.

    if (typeof JSON.stringify !== "function") {
        meta = {    // table of character substitutions
            "\b": "\\b",
            "\t": "\\t",
            "\n": "\\n",
            "\f": "\\f",
            "\r": "\\r",
            "\"": "\\\"",
            "\\": "\\\\"
        };
        JSON.stringify = function (value, replacer, space) {

// The stringify method takes a value and an optional replacer, and an optional
// space parameter, and returns a JSON text. The replacer can be a function
// that can replace values, or an array of strings that will select the keys.
// A default replacer method can be provided. Use of the space parameter can
// produce text that is more easily readable.

            var i;
            gap = "";
            indent = "";

// If the space parameter is a number, make an indent string containing that
// many spaces.

            if (typeof space === "number") {
                for (i = 0; i < space; i += 1) {
                    indent += " ";
                }

// If the space parameter is a string, it will be used as the indent string.

            } else if (typeof space === "string") {
                indent = space;
            }

// If there is a replacer, it must be a function or an array.
// Otherwise, throw an error.

            rep = replacer;
            if (replacer && typeof replacer !== "function" && (
                typeof replacer !== "object"
                || typeof replacer.length !== "number"
            )) {
                throw new Error("JSON.stringify");
            }

// Make a fake root object containing our value under the key of "".
// Return the result of stringifying the value.

            return str("", {"": value});
        };
    }


// If the JSON object does not yet have a parse method, give it one.

    if (typeof JSON.parse !== "function") {
        JSON.parse = function (text, reviver) {

// The parse method takes a text and an optional reviver function, and returns
// a JavaScript value if the text is a valid JSON text.

            var j;

            function walk(holder, key) {

// The walk method is used to recursively walk the resulting structure so
// that modifications can be made.

                var k;
                var v;
                var value = holder[key];
                if (value && typeof value === "object") {
                    for (k in value) {
                        if (Object.prototype.hasOwnProperty.call(value, k)) {
                            v = walk(value, k);
                            if (v !== undefined) {
                                value[k] = v;
                            } else {
                                delete value[k];
                            }
                        }
                    }
                }
                return reviver.call(holder, key, value);
            }


// Parsing happens in four stages. In the first stage, we replace certain
// Unicode characters with escape sequences. JavaScript handles many characters
// incorrectly, either silently deleting them, or treating them as line endings.

            text = String(text);
            rx_dangerous.lastIndex = 0;
            if (rx_dangerous.test(text)) {
                text = text.replace(rx_dangerous, function (a) {
                    return (
                        "\\u"
                        + ("0000" + a.charCodeAt(0).toString(16)).slice(-4)
                    );
                });
            }

// In the second stage, we run the text against regular expressions that look
// for non-JSON patterns. We are especially concerned with "()" and "new"
// because they can cause invocation, and "=" because it can cause mutation.
// But just to be safe, we want to reject all unexpected forms.

// We split the second stage into 4 regexp operations in order to work around
// crippling inefficiencies in IE's and Safari's regexp engines. First we
// replace the JSON backslash pairs with "@" (a non-JSON character). Second, we
// replace all simple value tokens with "]" characters. Third, we delete all
// open brackets that follow a colon or comma or that begin the text. Finally,
// we look to see that the remaining characters are only whitespace or "]" or
// "," or ":" or "{" or "}". If that is so, then the text is safe for eval.

            if (
                rx_one.test(
                    text
                        .replace(rx_two, "@")
                        .replace(rx_three, "]")
                        .replace(rx_four, "")
                )
            ) {

// In the third stage we use the eval function to compile the text into a
// JavaScript structure. The "{" operator is subject to a syntactic ambiguity
// in JavaScript: it can begin a block or an object literal. We wrap the text
// in parens to eliminate the ambiguity.

                j = eval("(" + text + ")");

// In the optional fourth stage, we recursively walk the new structure, passing
// each name/value pair to a reviver function for possible transformation.

                return (typeof reviver === "function")
                    ? walk({"": j}, "")
                    : j;
            }

// If the text is not JSON parseable, then a SyntaxError is thrown.

            throw new SyntaxError("JSON.parse");
        };
    }
}());

return JSON;
}());

function aetoolkitCepDataFolder() {
    var folder = new Folder(Folder.userData.fsName + "/AE-Toolkit-CEP");
    if (!folder.exists && !folder.create()) throw new Error("Cannot create " + folder.fsName);
    return folder;
}
function aetoolkitCepStateFile() {
    return new File((AEToolkitLibraryRoot ? aetoolkitCepCheckerLibraryRoot(AEToolkitLibraryRoot).fsName : aetoolkitCepDataFolder().fsName) + "/project-templates.json");
}
function aetoolkitCepLocalDataPath() {
    try { return aetoolkitCepDataFolder().fsName; }
    catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepDefaultState() {
    return '{"version":1,"templates":[{"id":"default-motion","name":"Default Motion Project","folders":{"afterEffects":"After Effects","assets":"Assets","toGfx":"Incoming","outputs":"Outputs","styleFrames":"Outputs/Style Frames"},"customFolders":[]}],"projects":[],"activeProjectId":""}';
}
function aetoolkitCepLoadState() {
    try {
        var file = aetoolkitCepStateFile();
        if (new File(file.fsName + ".lock").exists) throw new Error("Library is being saved. Refresh after the save finishes.");
        if (!file.exists) return aetoolkitCepDefaultState();
        file.encoding = "UTF-8";
        if (!file.open("r")) throw new Error("Cannot read saved templates.");
        var text = file.read(); file.close();
        AEToolkitJSON.parse(text);
        return text;
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepSaveState(jsonText) {
    try {
        var parsed = AEToolkitJSON.parse(jsonText);
        if (!parsed.templates || !(parsed.templates instanceof Array) || parsed.templates.length === 0 || !parsed.projects || !(parsed.projects instanceof Array)) throw new Error("Invalid project-template data.");
        var file = aetoolkitCepStateFile();
        if (file.exists) {
            file.encoding = "UTF-8";
            if (!file.open("r")) throw new Error("Cannot check the latest library revision.");
            var latestText = file.read(); file.close();
            var latest = AEToolkitJSON.parse(latestText);
            if (Number(latest.libraryRevision || 0) !== Number(parsed.libraryRevision || 0)) throw new Error("Library changed on another computer. Refresh library before saving your changes.");
        }
        parsed.libraryRevision = Number(parsed.libraryRevision || 0) + 1;
        jsonText = AEToolkitJSON.stringify(parsed);
        var temp = new File(file.fsName + ".tmp");
        temp.encoding = "UTF-8";
        if (!temp.open("w")) throw new Error("Cannot prepare template save.");
        if (!temp.write(jsonText)) { temp.close(); throw new Error("Cannot write template data."); }
        temp.close();
        var backup = new File(file.fsName + ".bak");
        if (backup.exists && !backup.remove()) throw new Error("Cannot replace the template backup.");
        if (file.exists && !file.copy(backup.fsName)) throw new Error("Cannot back up saved templates.");
        if (file.exists && !file.remove()) throw new Error("Cannot replace saved templates.");
        if (!temp.rename(file.name)) {
            if (backup.exists) backup.copy(file.fsName);
            throw new Error("Cannot finalize saved templates.");
        }
        if (backup.exists) backup.remove();
        return "OK";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepChooseProjectRoot() {
    try {
        var folder = Folder.selectDialog("Choose the project root folder");
        return folder ? folder.fsName : "";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepChooseFormatCSV() {
    var file, opened = false;
    try {
        file = File.openDialog("Choose client formats CSV", function (entry) { return entry instanceof Folder || /\.csv$/i.test(entry.name); });
        if (!file) return "";
        if (!file.exists || !/\.csv$/i.test(file.name)) throw new Error("Choose an existing CSV file.");
        if (file.length > 4 * 1024 * 1024) throw new Error("Formats CSV exceeds the 4 MB limit.");
        file.encoding = "UTF-8"; opened = file.open("r");
        if (!opened) throw new Error("Cannot read the formats CSV.");
        return AEToolkitJSON.stringify({path:file.fsName,text:file.read()});
    } catch (error) { return "ERROR: " + error.toString(); }
    finally { if (opened) file.close(); }
}
function aetoolkitCepRevealFolder(pathText) {
    try {
        var folder = new Folder(pathText);
        if (!folder.exists) throw new Error("Folder does not exist: " + folder.fsName);
        if (!folder.execute()) throw new Error("Could not open " + folder.fsName);
        return "OK";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepRelativeTemplateFolder(rootPath, folderPath) {
    var root = String(rootPath).replace(/\\/g, "/").replace(/\/+$/, ""), folder = String(folderPath).replace(/\\/g, "/").replace(/\/+$/, "");
    var windows = /^[A-Za-z]:/.test(root) || root.indexOf("//") === 0;
    var compareRoot = windows ? root.toLowerCase() : root, compareFolder = windows ? folder.toLowerCase() : folder;
    if (compareFolder.indexOf(compareRoot + "/") !== 0) throw new Error("Choose a folder inside the project root: " + root);
    var relative = folder.substring(root.length + 1);
    if (!relative || /(^|\/)\.\.?($|\/)/.test(relative)) throw new Error("Choose a subfolder inside the project root.");
    return relative;
}
function aetoolkitCepChooseTemplateFolder(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText || "{}"), root = options.root ? new Folder(options.root) : Folder.selectDialog("Choose a project root to calculate relative preset paths");
        if (!root) return "";
        if (!root.exists) throw new Error("Project root is unavailable: " + root.fsName);
        var selected = root.selectDlg("Choose a template folder inside " + root.fsName);
        if (!selected) return "";
        return AEToolkitJSON.stringify({ path: aetoolkitCepRelativeTemplateFolder(root.fsName, selected.fsName) });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepChooseRenderSubfolder() {
    try {
        var folder = Folder.selectDialog("Choose a render subfolder");
        return folder ? folder.name : "";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepRequireFolder(pathText) {
    var folder = new Folder(pathText);
    if (!folder.exists) throw new Error("Folder does not exist: " + folder.fsName);
    return folder;
}
function aetoolkitCepOpenProjectFromFolder(pathText) {
    try {
        aetoolkitCepRequireFolder(pathText);
        var selected = new File(pathText).openDlg("Choose an After Effects project", function (entry) {
            return entry instanceof Folder || /\.aepx?$/i.test(entry.name);
        });
        if (!selected) return "CANCELLED";
        while (selected.alias) selected = selected.resolve();
        if (!selected || !selected.exists) throw new Error("The selected project file is unavailable.");
        app.open(selected);
        return "Opened " + selected.name;
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepImportFromFolder(pathText) {
    try {
        var folder = aetoolkitCepRequireFolder(pathText);
        app.project.setDefaultImportFolder(folder);
        var imported = app.project.importFileWithDialog();
        return imported ? "Imported selected assets." : "CANCELLED";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepNormalizeSubfolder(value) {
    var path = String(value || "").replace(/\\/g, "/").replace(/^\s+|\s+$/g, "").replace(/\/+$/g, "");
    if (!path) return "";
    if (path.charAt(0) === "/" || /^[A-Za-z]:/.test(path) || /(^|\/)\.\.?($|\/)/.test(path)) throw new Error("Render subfolders must stay inside the selected project output folder.");
    return path;
}
function aetoolkitCepEnsureFolder(pathText) {
    var folder = new Folder(pathText);
    if (folder.exists) return folder;
    var parent = folder.parent;
    if (!parent || parent.fsName === folder.fsName) throw new Error("Cannot create output folder: " + folder.fsName);
    aetoolkitCepEnsureFolder(parent.fsName);
    if (!folder.create()) throw new Error("Cannot create output folder: " + folder.fsName);
    return folder;
}
function aetoolkitCepSelectedComps() {
    var comps = [], selected = app.project.selection;
    for (var i = 0; i < selected.length; i++) if (selected[i] instanceof CompItem) comps.push(selected[i]);
    if (!comps.length) throw new Error("Select one or more compositions in the Project panel before rendering.");
    return comps;
}
function aetoolkitCepOutputNumber(value) {
    var number = Number(value);
    return isFinite(number) && number > 0 ? Math.round(number) : 0;
}
function aetoolkitCepOutputDimensionsFromSettings(value) {
    var dimensions = null, width, height, key, child;
    if (!value || typeof value !== "object") return null;
    width = aetoolkitCepOutputNumber(value.Width || value.width || value["Output Width"] || value["output width"]);
    height = aetoolkitCepOutputNumber(value.Height || value.height || value["Output Height"] || value["output height"]);
    if (width && height) return { width: width, height: height };
    for (key in value) if (value.hasOwnProperty(key)) {
        child = value[key];
        if (child && typeof child === "object") {
            dimensions = aetoolkitCepOutputDimensionsFromSettings(child);
            if (dimensions) return dimensions;
        }
    }
    return null;
}
function aetoolkitCepOutputResizeEnabled(value) {
    var key, child, raw;
    if (!value || typeof value !== "object") return null;
    if (value.hasOwnProperty("Resize")) {
        raw = value.Resize;
        if (raw === false || String(raw).toLowerCase() === "false" || String(raw) === "0") return false;
        if (raw === true || String(raw).toLowerCase() === "true" || String(raw) === "1") return true;
    }
    for (key in value) if (value.hasOwnProperty(key)) {
        child = value[key];
        if (child && typeof child === "object") {
            raw = aetoolkitCepOutputResizeEnabled(child);
            if (raw !== null) return raw;
        }
    }
    return null;
}
function aetoolkitCepOutputDimensions(module, comp) {
    var settings, dimensions, resizeEnabled;
    if (module) {
        if (module.width && module.height) dimensions = { width: aetoolkitCepOutputNumber(module.width), height: aetoolkitCepOutputNumber(module.height) };
        if (!dimensions && module.getSettings && typeof GetSettingsFormat !== "undefined") {
            try {
                settings = module.getSettings(GetSettingsFormat.STRING);
                resizeEnabled = aetoolkitCepOutputResizeEnabled(settings);
                if (resizeEnabled !== false) dimensions = aetoolkitCepOutputDimensionsFromSettings(settings);
            } catch (settingsError) {}
        }
    }
    return dimensions || { width: aetoolkitCepOutputNumber(comp.width) || comp.width, height: aetoolkitCepOutputNumber(comp.height) || comp.height };
}
function aetoolkitCepRenderSelected(jsonText) {
    var oldQueueStates = [], newQueueItems = [], renderStarted = false;
    try {
        if (!app.project.file) throw new Error("Save the After Effects project before rendering.");
        var options = AEToolkitJSON.parse(jsonText), basePath = String(options.basePath || ""), includeFps = options.includeFps !== false;
        if (!basePath) throw new Error("The selected project has no output folder.");
        if (!options.outputTemplate) throw new Error("Choose an output preset before rendering.");
        var destination = basePath;
        var subfolder = aetoolkitCepNormalizeSubfolder(options.subfolder);
        if (subfolder) destination += "/" + subfolder;
        aetoolkitCepEnsureFolder(destination);
        var comps = aetoolkitCepSelectedComps(), queue = app.project.renderQueue, i, queueItem, outputModule, frameRate, dimensions, templateName;
        for (i = 1; i <= queue.numItems; i++) { oldQueueStates.push({ item: queue.item(i), render: queue.item(i).render }); queue.item(i).render = false; }
        templateName = String(options.outputTemplate);
        for (i = 0; i < comps.length; i++) {
            queueItem = queue.items.add(comps[i]);
            newQueueItems.push(queueItem);
            outputModule = queueItem.outputModule(1);
            try { outputModule.applyTemplate(templateName); }
            catch (templateError) { throw new Error("The render template '" + templateName + "' is not installed. " + templateError.toString()); }
            outputModule = queueItem.outputModule(1);
            // Studio naming: [compName]_[frameRate]fps_[width]x[height].[fileExtension].
            // Round to three decimals to avoid binary floating-point noise.
            frameRate = String(Math.round(comps[i].frameRate * 1000) / 1000).replace(".", "_");
            dimensions = aetoolkitCepOutputDimensions(outputModule, comps[i]);
            aetoolkitCepAssignOutputFile(queueItem, destination, comps[i].name + (includeFps ? "_" + frameRate + "fps" : "") + "_" + dimensions.width + "x" + dimensions.height);

        }
        renderStarted = true;
        queue.render();
        return "Rendered " + comps.length + " composition" + (comps.length === 1 ? "" : "s") + " to " + destination;
    } catch (error) { return "ERROR: " + error.toString(); }
    finally {
        if (!renderStarted) for (var addedIndex = newQueueItems.length - 1; addedIndex >= 0; addedIndex--) newQueueItems[addedIndex].remove();
        for (var queueIndex = 0; queueIndex < oldQueueStates.length; queueIndex++) oldQueueStates[queueIndex].item.render = oldQueueStates[queueIndex].render;
    }
}
function aetoolkitCepCleanImportPath(value) {
    var path = String(value || "").replace(/^\s+|\s+$/g, "");
    if ((path.charAt(0) === "\"" && path.charAt(path.length - 1) === "\"") || (path.charAt(0) === "'" && path.charAt(path.length - 1) === "'")) path = path.substring(1, path.length - 1);
    if (/^file:/i.test(path)) {
        if (/^file:\/\/localhost\//i.test(path)) path = path.replace(/^file:\/\/localhost/i, "");
        else if (/^file:\/\/\//i.test(path)) path = path.replace(/^file:\/\//i, "");
        else if (/^file:\/\//i.test(path)) path = path.replace(/^file:\/\//i, "//");
        try { path = decodeURI(path); } catch (decodeError) {}
        if (/^\/[A-Za-z]:\//.test(path)) path = path.substring(1);
    }
    return path;
}
function aetoolkitCepIsAbsolutePath(path) {
    // Keep the branches separate: ExtendScript can mis-evaluate mixed logical chains.
    if (path.charAt(0) === "/") return true;
    if (path.substr(0, 2) === "\\\\") return true;
    if (path.length < 3) return false;
    if (path.charAt(1) !== ":") return false;
    return path.charAt(2) === "/" || path.charAt(2) === "\\";
}
function aetoolkitCepJoinImportPath(folder, name) {
    while (folder.length && (folder.charAt(folder.length - 1) === "/" || folder.charAt(folder.length - 1) === "\\")) folder = folder.substring(0, folder.length - 1);
    while (name.length && (name.charAt(0) === "/" || name.charAt(0) === "\\")) name = name.substring(1);
    return folder + "/" + name;
}
function aetoolkitCepImportAssetPaths(text) {
    var imported = 0, errors = [], seen = {}, folderPath = "", lines = String(text || "").replace(/\r/g, "").split("\n");
    if (!String(text || "").replace(/\s/g, "")) return AEToolkitJSON.stringify({ imported: imported, errors: ["Paste one or more asset paths before importing."] });
    app.beginUndoGroup("AE Toolkit CEP: Import assets");
    try {
        for (var i = 0; i < lines.length; i++) {
            var path = aetoolkitCepCleanImportPath(lines[i]);
            if (!path) continue;
            var candidate = aetoolkitCepIsAbsolutePath(path) ? path : folderPath ? aetoolkitCepJoinImportPath(folderPath, path) : "";
            if (!candidate) { errors.push("Line " + (i + 1) + " needs an absolute path or a preceding folder path."); continue; }
            var file = new File(candidate);
            // Try the literal path first. Terminal escapes spaces in dragged Mac paths.
            // Never strip Windows separators or alter an existing literal filename.
            if (!file.exists && !new Folder(candidate).exists && candidate.charAt(0) === "/" && candidate.substr(0, 2) !== "//") {
                var unescaped = candidate.replace(/\\([ \t\u00a0\u202f])/g, "$1");
                if (unescaped !== candidate && (new File(unescaped).exists || new Folder(unescaped).exists)) {
                    candidate = unescaped;
                    file = new File(candidate);
                }
            }
            if (!file.exists && new Folder(candidate).exists) { folderPath = candidate; continue; }
            var key = candidate.split("\\").join("/");
            if ($.os.indexOf("Win") !== -1) key = key.toLowerCase();
            if (seen[key]) continue;
            seen[key] = true;
            if (!file.exists) { errors.push("Not found: " + file.fsName); continue; }
            try { app.project.importFile(new ImportOptions(file)); imported++; }
            catch (importError) { errors.push("Could not import " + file.fsName + ": " + importError.toString()); }
        }
    } finally { app.endUndoGroup(); }
    if (!imported && !errors.length) errors.push("No file paths were found.");
    return AEToolkitJSON.stringify({ imported: imported, errors: errors });
}
function aetoolkitCepEnsureXmp() {
    if (ExternalObject.AdobeXMPScript === undefined) ExternalObject.AdobeXMPScript = new ExternalObject("lib:AdobeXMPScript");
}
function aetoolkitCepUniqueSourcePath(paths, value) {
    var path = value && value.value !== undefined ? value.value : value;
    if (!path) return;
    path = aetoolkitCepCleanImportPath(String(path).replace(/^\s+|\s+$/g, "").replace(/&amp;/g, "&"));
    if (!/\.aepx?$/i.test(path)) return;
    for (var i = 0; i < paths.length; i++) if (paths[i] === path) return;
    paths.push(path);
}
function aetoolkitCepReadSourceLinks(xmp) {
    var paths = [], creator = XMPConst.NS_CREATOR_ATOM || "http://ns.adobe.com/creatorAtom/1.0/", dynamicMedia = XMPConst.NS_DM || "http://ns.adobe.com/xmp/1.0/DynamicMedia/";
    function read(call) {
        try {
            var property = call();
            aetoolkitCepUniqueSourcePath(paths, property && String(property.value !== undefined ? property.value : property));
        } catch (readError) {}
    }
    read(function () { return xmp.getStructField(creator, "aeProjectLink", creator, "fullPath"); });
    read(function () { return xmp.getStructField(creator, "aeProjectLink", creator, "path"); });
    read(function () { return xmp.getStructField(creator, "MacAtom", creator, "PosixProjectPath"); });
    read(function () { return xmp.getStructField(creator, "WindowsAtom", creator, "UncProjectPath"); });
    read(function () { return xmp.getStructField(dynamicMedia, "projectRef", dynamicMedia, "path"); });
    read(function () { return xmp.getProperty(creator, "fullPath"); });
    read(function () { return xmp.getProperty(creator, "aeProjectLink/fullPath"); });
    read(function () { return xmp.getProperty(creator, "aeProjectLink/path"); });
    read(function () { return xmp.getProperty(dynamicMedia, "projectRef/path"); });
    // Some AE versions write the link as a flat creatorAtom property instead of a struct.
    read(function () { return xmp.getProperty(creator, "AeProjectLinkFullPath"); });
    read(function () { return xmp.getProperty(creator, "MacAtomPosixProjectPath"); });
    read(function () { return xmp.getProperty(creator, "WindowsAtomUncProjectPath"); });
    return paths;
}
function aetoolkitCepReadEmbeddedXmp(file) {
    var opened = false, text = "", start, end;
    try {
        if (!file || file.length > 64 * 1024 * 1024) return "";
        file.encoding = "BINARY";
        opened = file.open("r");
        if (!opened) return "";
        text = file.read();
        start = text.indexOf("<?xpacket");
        if (start < 0) start = text.indexOf("<x:xmpmeta");
        if (start < 0) return "";
        end = text.indexOf("<?xpacket end", start);
        if (end >= 0) { end = text.indexOf("?>", end); if (end >= 0) end += 2; }
        if (end < 0) { end = text.indexOf("</x:xmpmeta>", start); if (end >= 0) end += 12; }
        return end > start ? text.substring(start, end) : "";
    } catch (embeddedTextError) { return ""; }
    finally { if (opened) try { file.close(); } catch (closeError) {} }
}
function aetoolkitCepReadFootageSourceLinks(file) {
    var paths = [], notices = [], handle;
    function merge(xmp) {
        var found = aetoolkitCepReadSourceLinks(xmp);
        for (var i = 0; i < found.length; i++) aetoolkitCepUniqueSourcePath(paths, found[i]);
    }
    try {
        handle = new XMPFile(file.fsName, XMPConst.FILE_UNKNOWN, XMPConst.OPEN_FOR_READ);
        merge(handle.getXMP());
    } catch (embeddedError) { notices.push("Embedded metadata could not be read."); }
    finally { if (handle) try { handle.closeFile(); } catch (closeError) {} }
    if (!paths.length) {
        try {
            var packet = aetoolkitCepReadEmbeddedXmp(file);
            if (packet) merge(new XMPMeta(packet));
        } catch (embeddedPacketError) { notices.push("Embedded XMP packet could not be parsed."); }
    }
    var sidecarPaths = [file.fsName + ".xmp", file.fsName.replace(/\.[^\/.]+$/, "") + ".xmp"];
    for (var i = 0; i < sidecarPaths.length; i++) {
        if (i > 0 && sidecarPaths[i] === sidecarPaths[0]) continue;
        var sidecar = new File(sidecarPaths[i]), opened = false;
        if (!sidecar.exists) continue;
        try {
            if (sidecar.length > 10 * 1024 * 1024) throw new Error("sidecar exceeds 10 MB");
            sidecar.encoding = "UTF-8";
            opened = sidecar.open("r");
            if (!opened) throw new Error("cannot open sidecar");
            merge(new XMPMeta(sidecar.read()));
        } catch (sidecarError) { notices.push(sidecar.name + " could not be read."); }
        finally { if (opened) sidecar.close(); }
    }
    return { paths: paths, notices: notices };
}
function aetoolkitCepSourceProjectFile(pathText) {
    var path = aetoolkitCepCleanImportPath(pathText).split("\\").join("/");
    if (!/\.aepx?$/i.test(path) || !aetoolkitCepIsAbsolutePath(path)) return null;
    return new File(path);
}
function aetoolkitCepArrayContains(values, value) {
    for (var i = 0; i < values.length; i++) if (values[i] === value) return true;
    return false;
}
function aetoolkitCepDiscoverSourceProjects() {
    try {
        aetoolkitCepEnsureXmp();
        var selection = app.project.selection, records = [], notices = [], sourceNames = [], seen = {};
        if (!selection.length) throw new Error("Select rendered footage in the Project panel first.");
        for (var i = 0; i < selection.length; i++) {
            var item = selection[i];
            if (!(item instanceof FootageItem) || !item.file) { notices.push(item.name + ": select file-based footage."); continue; }
            if (!item.file.exists) { notices.push(item.name + ": source media is offline."); continue; }
            var renderName = item.file.name;
            try { renderName = decodeURIComponent(renderName); } catch (nameError) {}
            sourceNames.push(renderName);
            var result = aetoolkitCepReadFootageSourceLinks(item.file);
            if (!result.paths.length) notices.push(item.name + ": no explicit After Effects project link was found.");
            for (var j = 0; j < result.paths.length; j++) {
                var file = aetoolkitCepSourceProjectFile(result.paths[j]);
                if (!file) { notices.push(item.name + ": project link is not an absolute .aep or .aepx path."); continue; }
                var key = file.fsName;
                if ($.os.indexOf("Win") !== -1) key = key.toLowerCase();
                if (!seen[key]) {
                    seen[key] = { path: file.fsName, exists: file.exists, colorSpace: aetoolkitCepSourceProjectColorSpace(file), sourceNames: [] };
                    records.push(seen[key]);
                }
                if (!aetoolkitCepArrayContains(seen[key].sourceNames, renderName)) seen[key].sourceNames.push(renderName);
            }
            for (j = 0; j < result.notices.length; j++) notices.push(item.name + ": " + result.notices[j]);
        }
        return AEToolkitJSON.stringify({ records: records, notices: notices, sourceNames: sourceNames });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepProjectFolder(name) {
    var root = app.project.rootFolder;
    for (var i = 1; i <= root.numItems; i++) {
        var item = root.item(i);
        if (item instanceof FolderItem && item.name === name) return item;
    }
    return app.project.items.addFolder(name);
}
function aetoolkitCepSourceName(name) {
    var variants = aetoolkitCepSourceNameVariants(name);
    return variants[variants.length - 1];
}
function aetoolkitCepSourceNameVariants(name) {
    var stem = String(name).replace(/^.*[\\\/]/, "").replace(/\.[^.]+$/, ""), names = [stem];
    function add(value) { if (value && !aetoolkitCepArrayContains(names, value)) names.push(value); return value; }
    // AE sequence tokens and actual image frame numbers follow the render size.
    stem = add(stem.replace(/[_ .-]\[#+\]$/, ""));
    stem = add(stem.replace(/(\d+x\d+)[_ .-]\d+$/i, "$1"));
    stem = add(stem.replace(/[_ -]\d+x\d+$/i, ""));
    add(stem.replace(/[_ -]\d+(?:[._]\d+)?fps$/i, ""));
    return names;
}
function aetoolkitCepSourceCompMatch(comps, renderName) {
    var names = aetoolkitCepSourceNameVariants(renderName), best = [], score = -1;
    for (var i = 0; i < comps.length; i++) {
        var name = String(comps[i].name), folded = name.toLowerCase(), rank = -1, method = "";
        for (var j = 0; j < names.length; j++) {
            var candidate = names[j], current = -1, kind = "";
            if (name === candidate) { current = (j === 0 ? 4000000 : 3000000) + name.length; kind = j === 0 ? "Exact name" : "Render suffix removed"; }
            else if (folded === candidate.toLowerCase()) { current = (j === 0 ? 3500000 : 2500000) + name.length; kind = "Name ignoring case"; }
            else if (folded && candidate.toLowerCase().indexOf(folded) === 0 && /^[_ .-]/.test(candidate.substring(name.length))) { current = name.length; kind = "Longest name prefix"; }
            if (current > rank) { rank = current; method = kind; }
        }
        if (rank < 0 || rank < score) continue;
        if (rank > score) { best = []; score = rank; }
        // Identical names can appear in several folders. Pick the first copy.
        var duplicate = false;
        for (j = 0; j < best.length; j++) if (best[j].comp.name === name) duplicate = true;
        if (!duplicate) best.push({ comp: comps[i], method: method });
    }
    return best;
}
function aetoolkitCepGatherSourceComps(folder, comps) {
    if (!(folder instanceof FolderItem)) return;
    for (var i = 1; i <= folder.numItems; i++) {
        var item = folder.item(i);
        if (item instanceof CompItem) comps.push(item);
        else if (item instanceof FolderItem) aetoolkitCepGatherSourceComps(item, comps);
    }
}
function aetoolkitCepImportSourceProjects(jsonText) {
    var imported = 0, isolated = 0, errors = [], matches = [];
    try {
        var options = AEToolkitJSON.parse(jsonText), paths = options.paths || [], sourceNames = options.sourceNames || [];
        if (!paths.length) throw new Error("Select at least one source project.");
        var projectsFolder = aetoolkitCepProjectFolder("ImportedProjects"), compsFolder = null, seenPaths = {};
        app.beginUndoGroup("AE Toolkit CEP: Import source projects");
        try {
            for (var i = 0; i < paths.length; i++) {
                var file = aetoolkitCepSourceProjectFile(paths[i]);
                if (!file || !file.exists) { errors.push("Not found: " + paths[i]); continue; }
                var key = file.fsName;
                if ($.os.indexOf("Win") !== -1) key = key.toLowerCase();
                if (seenPaths[key]) continue;
                seenPaths[key] = true;
                try {
                    var project = app.project.importFile(new ImportOptions(file));
                    project.parentFolder = projectsFolder;
                    imported++;
                    var names = sourceNames, records = options.records, comps = [];
                    if (records) {
                        names = [];
                        for (var r = 0; r < records.length; r++) {
                            var recordFile = aetoolkitCepSourceProjectFile(records[r].path);
                            if (recordFile && ($.os.indexOf("Win") !== -1 ? recordFile.fsName.toLowerCase() : recordFile.fsName) === key) names = records[r].sourceNames || [];
                        }
                    }
                    // Snapshot every candidate before moving items out of live folders.
                    aetoolkitCepGatherSourceComps(project, comps);
                    var seenNames = {};
                    for (var n = 0; n < names.length; n++) {
                        if (seenNames["$" + names[n]]) continue;
                        seenNames["$" + names[n]] = true;
                        var found = aetoolkitCepSourceCompMatch(comps, names[n]), entry = { projectPath: file.fsName, renderName: names[n], status: "unmatched", candidates: [] };
                        if (found.length === 1) {
                            var comp = found[0].comp, existing = null;
                            if (!compsFolder) compsFolder = aetoolkitCepProjectFolder("ImportedComps");
                            for (var c = 1; c <= compsFolder.numItems; c++) {
                                var current = compsFolder.item(c);
                                if (current instanceof CompItem && current.name === comp.name) { existing = current; break; }
                            }
                            entry.compName = comp.name; entry.method = found[0].method;
                            if (existing) entry.status = "reused";
                            else { comp.parentFolder = compsFolder; isolated++; entry.status = "moved"; }
                        } else if (found.length > 1) {
                            entry.status = "ambiguous";
                            for (c = 0; c < found.length; c++) entry.candidates.push(found[c].comp.name);
                        }
                        matches.push(entry);
                    }
                } catch (importError) { errors.push("Could not import " + file.fsName + ": " + importError.toString()); }
            }
        } finally { app.endUndoGroup(); }
    } catch (error) { errors.push(error.toString()); }
    return AEToolkitJSON.stringify({ imported: imported, isolated: isolated, matches: matches, errors: errors });
}
function aetoolkitCepNumber(value, label, minimum, maximum, integerOnly) {
    var parsed = Number(value);
    if (isNaN(parsed) || parsed < minimum || parsed > maximum || integerOnly && Math.floor(parsed) !== parsed) throw new Error(label + " must be between " + minimum + " and " + maximum + ".");
    return parsed;
}
function aetoolkitCepSafeName(value) {
    return String(value || "").replace(/^\s+|\s+$/g, "").replace(/[\\\/:*?"<>|\r\n]+/g, "").replace(/\s+/g, " ");
}
function aetoolkitCepBuildCompName(options, index) {
    if (options.namingFields) {
        var fields = options.namingFields, values = options.namingValues || {}, pieces = [], ids = {}, n, field, value, digits;
        if (!(fields instanceof Array) || !fields.length) throw new Error("Add at least one naming field.");
        for (n = 0; n < fields.length; n++) {
            field = fields[n];
            if (!field.id || ids[field.id]) throw new Error("Naming fields must have unique IDs.");
            ids[field.id] = true;
            value = Object.prototype.hasOwnProperty.call(values, field.id) ? values[field.id] : field.value;
            if (field.type === "format") value = options.format;
            else if (field.type === "version") {
                if (!/^\d+$/.test(String(value))) throw new Error("Version must be a whole number.");
                digits = Number(field.digits);
                if (digits < 1 || digits > 6 || Math.floor(digits) !== digits || isNaN(digits)) throw new Error("Version digits must be 1–6.");
                value = String(Number(value)); while (value.length < digits) value = "0" + value;
                value = String(field.prefix === undefined ? "v" : field.prefix) + value;
            } else if (field.type !== "text") throw new Error("Unknown naming field type.");
            value = aetoolkitCepSafeName(value).replace(/\s+/g, "_");
            if (value) pieces.push(value);
        }
        return pieces.length ? pieces.join("_") : "Comp";
    }
    var defaults = ["job", "format", "style", "description", "version", "initials"];
    var order = options.namingOrder || defaults, parts = [], seen = {}, i, j, key, valid, part;
    if (!(order instanceof Array) || order.length !== defaults.length) throw new Error("Invalid composition naming order.");
    for (i = 0; i < order.length; i++) {
        key = order[i]; valid = false;
        for (j = 0; j < defaults.length; j++) if (defaults[j] === key) valid = true;
        if (!valid || seen[key]) throw new Error("Each naming field must appear exactly once.");
        seen[key] = true;
        part = key === "version" ? "v" + aetoolkitCepPadNumber(index || 1, 2) : aetoolkitCepSafeName(options[key]);
        if (part) parts.push(part.replace(/\s+/g, "_"));
    }
    if (parts.length === 1 && !options.initials) parts.unshift("Comp");
    return parts.join("_");
}
function aetoolkitCepCompDimensions(options) {
    return {
        width: aetoolkitCepNumber(options.width, "Width", 1, 30000, true),
        height: aetoolkitCepNumber(options.height, "Height", 1, 30000, true),
        fps: aetoolkitCepNumber(options.fps, "FPS", 1, 240, false),
        duration: aetoolkitCepNumber(options.duration, "Duration", 0.001, 86400, false)
    };
}
function aetoolkitCepCreateComp(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), settings = aetoolkitCepCompDimensions(options), name = aetoolkitCepBuildCompName(options, 1), comp;
        if (options.addGuides) aetoolkitCepPrepareGuideFiles(options.guideAssets || {});
        app.beginUndoGroup("AE Toolkit CEP: Create composition");
        try {
            comp = app.project.items.addComp(name, settings.width, settings.height, 1, settings.duration, settings.fps);
            comp.label = 14;
            if (options.addGuides) aetoolkitCepAddPresetGuides(comp, options.guideAssets || {});
        } catch (creationError) { if (comp) comp.remove(); throw creationError; }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ id: comp.id, name: comp.name, width: comp.width, height: comp.height, fps: comp.frameRate });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepChooseGuideAsset() {
    try {
        var file = File.openDialog("Choose a guide asset", function (entry) { return entry instanceof Folder || /\.(ai|jpg|jpeg|png|psd|tif|tiff)$/i.test(entry.name); });
        return file ? file.fsName : "";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepPresetAssetFolder(id, libraryRoot) {
    var safeId = String(id || "").replace(/[^a-z0-9_-]/ig, "");
    if (!safeId) throw new Error("Preset needs a safe name before copying guide assets.");
    return aetoolkitCepEnsureFolder((libraryRoot ? aetoolkitCepCheckerLibraryRoot(libraryRoot).fsName : aetoolkitCepDataFolder().fsName) + "/guide-assets/" + safeId);
}
function aetoolkitCepCopyPresetAsset(folder, sourcePath, label) {
    var source = aetoolkitCepResolveGuideAsset(sourcePath), safeLabel = String(label).replace(/[^a-z0-9_-]/ig, ""), target, attempt = 0, dot, base, extension;
    if (!source.exists) throw new Error(label + " guide file is unavailable: " + source.fsName);
    if (String(sourcePath).indexOf("bundled:") === 0) return sourcePath;
    if (source.parent && source.parent.fsName === folder.fsName) return source.fsName;
    dot = source.name.lastIndexOf("."); base = dot > 0 ? source.name.substring(0, dot) : source.name; extension = dot > 0 ? source.name.substring(dot) : "";
    do { target = new File(folder.fsName + "/" + safeLabel + "_" + base + (attempt ? "_" + aetoolkitCepPadNumber(attempt, 2) : "") + extension); attempt++; } while (target.exists && target.fsName !== source.fsName && attempt < 10000);
    if (target.fsName === source.fsName || target.exists) return target.fsName;
    if (!source.copy(target.fsName)) throw new Error("Could not copy " + source.name + " into " + folder.fsName);
    return target.fsName;
}
function aetoolkitCepGuideKeys(assets) {
    var keys = [], key;
    for (key in assets) if (Object.prototype.hasOwnProperty.call(assets, key) && /^(matte|chartOne|chartTwo|matte_[a-z0-9]+|guide_[a-z0-9]+)$/.test(key)) keys.push(key);
    return keys;
}
function aetoolkitCepStorePresetAssets(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), assets = options.assets || {}, folder = aetoolkitCepPresetAssetFolder(options.id, options.libraryRoot), saved = {};
        var keys = aetoolkitCepGuideKeys(assets), i;
        for (i = 0; i < keys.length; i++) {
            var stored = assets[keys[i]] ? aetoolkitCepCopyPresetAsset(folder, assets[keys[i]], keys[i]) : "";
            var base = options.libraryRoot ? aetoolkitCepCheckerLibraryRoot(options.libraryRoot).fsName : aetoolkitCepDataFolder().fsName;
            saved[keys[i]] = stored.indexOf(base + "/") === 0 ? "library:" + stored.substring(base.length + 1) : stored;
        }
        return AEToolkitJSON.stringify(saved);
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepGuideFootage(file) {
    var item, i;
    for (i = 1; i <= app.project.numItems; i++) {
        item = app.project.item(i);
        try { if (item instanceof FootageItem && item.file && item.file.fsName === file.fsName) return item; } catch (ignoreError) {}
    }
    return app.project.importFile(new ImportOptions(file));
}
function aetoolkitCepAddPresetGuides(comp, assets) {
    var keys = aetoolkitCepGuideKeys(assets), ordered = [], i, path, file, footage, layer;
    // Define top-to-bottom order explicitly; reverse insertion keeps all guides above mattes.
    if (assets.chartOne) ordered.push("chartOne");
    if (assets.chartTwo) ordered.push("chartTwo");
    for (i = 0; i < keys.length; i++) if (keys[i].indexOf("matte") !== 0 && keys[i] !== "chartOne" && keys[i] !== "chartTwo") ordered.push(keys[i]);
    if (assets.matte) ordered.push("matte");
    for (i = 0; i < keys.length; i++) if (keys[i].indexOf("matte") === 0 && keys[i] !== "matte") ordered.push(keys[i]);
    keys = ordered;
    for (i = keys.length - 1; i >= 0; i--) {
        path = assets[keys[i]];
        if (!path) continue;
        file = aetoolkitCepResolveGuideAsset(path);
        if (!file.exists) throw new Error("Stored " + keys[i] + " guide file is unavailable: " + file.fsName);
        footage = aetoolkitCepGuideFootage(file);
        layer = comp.layers.add(footage);
        if (layer.moveToBeginning) layer.moveToBeginning();
        layer.guideLayer = true;
        layer.comment = "Toolbox2:format-guide:" + keys[i];
        try { layer.transform.position.setValue([comp.width / 2, comp.height / 2]); } catch (positionError) {}
        if (keys[i].indexOf("matte") !== 0) try { layer.opacity.setValue(50); } catch (opacityError) {}
    }
}
function aetoolkitCepPrepareGuideFiles(assets) {
    var keys = aetoolkitCepGuideKeys(assets), i, file;
    for (i = 0; i < keys.length; i++) if (assets[keys[i]]) {
        file = aetoolkitCepResolveGuideAsset(assets[keys[i]]);
        if (!file.exists) throw new Error("Guide file is unavailable: " + file.fsName);
        aetoolkitCepGuideFootage(file);
    }
}
function aetoolkitCepReplacePresetGuides(comp, assets, knownAssets) {
    var old = [], paths = {}, keys, i, j, layer, file;
    for (i = 0; i < knownAssets.length; i++) {
        keys = aetoolkitCepGuideKeys(knownAssets[i]);
        for (j = 0; j < keys.length; j++) if (knownAssets[i][keys[j]]) paths[aetoolkitCepResolveGuideAsset(knownAssets[i][keys[j]]).fsName] = true;
    }
    for (i = 1; i <= comp.numLayers; i++) {
        layer = comp.layer(i);
        if (String(layer.comment || "").indexOf("Toolbox2:format-guide:") === 0) old.push(layer);
        else if (layer.guideLayer) {
            try { file = layer.source.file; if (file && paths[file.fsName]) old.push(layer); } catch (ignoreError) {}
        }
    }
    // Add the replacement before removing existing guides so a failed import preserves them.
    aetoolkitCepAddPresetGuides(comp, assets);
    for (i = 0; i < old.length; i++) { old[i].locked = false; old[i].remove(); }
}
function aetoolkitCepResizeCompCentered(comp, width, height) {
    var topLevel = [], changed = [], center, target, parent, i, layer, locked, threeD = false;
    if (!comp.numLayers || !comp.layers || !comp.layers.addNull) { comp.width = width; comp.height = height; return; }
    for (i = 1; i <= comp.numLayers; i++) {
        layer = comp.layer(i);
        if (!layer.parent) { topLevel.push(layer); if (layer.threeDLayer) threeD = true; }
    }
    if (!topLevel.length) { comp.width = width; comp.height = height; return; }
    center = [comp.width / 2, comp.height / 2, 0]; target = [width / 2, height / 2, 0];
    parent = comp.layers.addNull(comp.duration);
    parent.name = aetoolkitCepUniqueLayerName(comp, "Toolbox resize center");
    parent.threeDLayer = threeD;
    parent.position.setValue(threeD ? center : [center[0], center[1]]);
    try {
        for (i = 0; i < topLevel.length; i++) {
            layer = topLevel[i]; locked = layer.locked;
            try {
                layer.locked = false;
                layer.parent = parent;
                changed.push({layer:layer, locked:locked});
            } catch (parentError) { layer.locked = locked; }
        }
        comp.width = width; comp.height = height;
        parent.position.setValue(threeD ? target : [target[0], target[1]]);
    } finally {
        for (i = 0; i < changed.length; i++) {
            layer = changed[i].layer;
            try { layer.parent = null; } catch (unparentError) {}
            try { layer.locked = changed[i].locked; } catch (lockError) {}
        }
        try { parent.remove(); } catch (removeError) {}
    }
}
function aetoolkitCepModifySelectedComps(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), updateSize = !!options.updateSize, updateFps = !!options.updateFps, renameBase = aetoolkitCepSafeName(options.renameBase), settings, comps, i;
        if (!updateSize && !updateFps && !renameBase && !options.conformSolids) throw new Error("Choose size, FPS, rename, or conform solids before modifying comps.");
        if (updateSize || updateFps) settings = aetoolkitCepCompDimensions(options);
        comps = aetoolkitCepSelectedComps();
        app.beginUndoGroup("AE Toolkit CEP: Modify compositions");
        try {
            if (updateSize && options.replaceGuides) aetoolkitCepPrepareGuideFiles(options.guideAssets || {});
            for (i = 0; i < comps.length; i++) {
                if (updateSize) aetoolkitCepResizeCompCentered(comps[i], settings.width, settings.height);
                if (updateSize && options.replaceGuides) aetoolkitCepReplacePresetGuides(comps[i], options.guideAssets || {}, options.knownGuideAssets || []);
                if (updateFps) comps[i].frameRate = settings.fps;
                if (options.conformSolids) aetoolkitCepConformCompSolids(comps[i]);
                if (renameBase) comps[i].name = renameBase + "_" + aetoolkitCepPadNumber(i + 1, 2);
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ modified: comps.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepPadNumber(value, width) {
    var text = String(value);
    while (text.length < width) text = "0" + text;
    return text;
}
function aetoolkitCepReplaceLiteral(value, find, replacement) {
    var pieces = String(value).split(find);
    return pieces.join(replacement);
}
function aetoolkitCepRenameSelectedItems(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), operation = options.operation, find = String(options.find || ""), replacement = String(options.replace || ""), selected = app.project.selection, start, i, item;
        if (!selected.length) throw new Error("Select one or more project items before renaming.");
        if (operation !== "replace" && operation !== "prefix" && operation !== "suffix" && operation !== "number" && operation !== "remove") throw new Error("Choose a rename operation.");
        if ((operation === "replace" || operation === "remove") && !find) throw new Error("Enter text to find.");
        if ((operation === "prefix" || operation === "suffix") && !find) throw new Error("Enter a prefix or suffix.");
        start = aetoolkitCepNumber(options.start || 1, "Start number", 0, 999999, true);
        app.beginUndoGroup("AE Toolkit CEP: Rename project items");
        try {
            for (i = 0; i < selected.length; i++) {
                item = selected[i];
                if (operation === "replace") item.name = aetoolkitCepReplaceLiteral(item.name, find, replacement);
                else if (operation === "remove") item.name = aetoolkitCepReplaceLiteral(item.name, find, "");
                else if (operation === "prefix") item.name = find + item.name;
                else if (operation === "suffix") item.name = item.name + find;
                else item.name = item.name + "_" + aetoolkitCepPadNumber(start + i, 2);
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ renamed: selected.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
// Rewrite direct literal comp calls only. Leave dynamic and external references alone.
function aetoolkitCepDuplicateExpression(text, names, report) {
    return text.replace(/\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|`(?:\\[\s\S]|[^`\\])*`|([A-Za-z_$][\w$]*)(?:\s*\(\s*(?:(["'])([^"'\\\r\n]*)\2\s*\))?)?/g,
        function (token, word, quote, name, offset) {
            if (word !== "comp" || !/\(/.test(token) || /\.\s*$/.test(text.substring(0, offset))) return token;
            if (!quote) { report.review++; return token; }
            var entry = names["$" + name];
            if (entry === false) { report.review++; return token; }
            if (!entry) return token;
            report.references++;
            return token.substring(0, token.indexOf(quote)) + AEToolkitJSON.stringify(entry.name) + ")";
        });
}
function aetoolkitCepDuplicateExpressions(group, names, report, copyExpressions) {
    for (var i = 1; i <= group.numProperties; i++) {
        var property = group.property(i);
        if (!property) continue;
        if (property.numProperties) aetoolkitCepDuplicateExpressions(property, names, report, copyExpressions);
        if (property.canSetExpression && property.expression) {
            if (!copyExpressions) { property.expression = ""; continue; }
            var original = property.expression, enabled = property.expressionEnabled;
            var next = aetoolkitCepDuplicateExpression(original, names, report);
            if (next !== original) {
                property.expression = next;
                property.expressionEnabled = enabled;
            }
        }
    }
}
function aetoolkitCepDuplicateCompName(original, options) {
    var name = original;
    if (options.renameOperation === "replace") name = aetoolkitCepReplaceLiteral(name, options.search, options.replacement);
    else if (options.renameOperation === "prefix") name = options.search + name;
    else if (options.renameOperation === "suffix") name = name + options.search;
    if (options.bumpVersion) name = name.replace(/([0-9]+)$/, function (digits) {
        var carry = 1, result = "", i, value;
        for (i = digits.length - 1; i >= 0; i--) {
            value = Number(digits.charAt(i)) + carry;
            carry = value === 10 ? 1 : 0;
            result = String(value % 10) + result;
        }
        return (carry ? "1" : "") + result;
    });
    return name !== original && /\S/.test(name) ? name : original + " Copy";
}
function aetoolkitCepDuplicateCompTree(jsonText) {
    try {
        var options = jsonText ? AEToolkitJSON.parse(jsonText) : {};
        if (/^(replace|prefix|suffix)$/.test(options.renameOperation) && !options.search) throw new Error("Enter text for the selected rename operation before duplicating.");
        var roots = [], selection = app.project.selection, originals = [], copies = [], solidCopies = {}, createdSolids = [], byId = {}, names = {}, counts = {}, used = {}, rootIds = {}, report = {comps:0, solids:0, references:0, review:0}, i, j, item;
        for (i = 0; i < selection.length; i++) if (selection[i] instanceof CompItem) roots.push(selection[i]);
        if (!roots.length) throw new Error("Select one or more compositions in the Project panel.");
        function collect(comp) {
            if (byId["$" + comp.id] !== undefined) return;
            byId["$" + comp.id] = originals.length; originals.push(comp);
            for (var n = 1; n <= comp.numLayers; n++) {
                var layer = comp.layer(n);
                if (layer instanceof AVLayer && layer.source instanceof CompItem && (!options.onlyPrefixed || rootIds["$" + layer.source.id] || /^(p_|pre_)/.test(layer.source.name))) collect(layer.source);
            }
        }
        for (i = 1; i <= app.project.numItems; i++) {
            item = app.project.item(i);
            if (item instanceof CompItem) {
                var key = "$" + item.name;
                used[key] = true; counts[key] = (counts[key] || 0) + 1;
            }
        }
        for (i = 0; i < roots.length; i++) rootIds["$" + roots[i].id] = true;
        for (i = 0; i < roots.length; i++) collect(roots[i]);
        app.beginUndoGroup("AE Toolkit CEP: True Comp Duplicator");
        try {
            for (i = 0; i < originals.length; i++) {
                var original = originals[i], base = aetoolkitCepDuplicateCompName(original.name, options), name = base, number = 2;
                while (used["$" + name]) name = base + " " + number++;
                var duplicate = original.duplicate(); copies.push(duplicate);
                duplicate.name = name; used["$" + duplicate.name] = true;
                names["$" + original.name] = counts["$" + original.name] === 1 ? duplicate : false;
            }
            for (i = 0; i < copies.length; i++) {
                for (j = 1; j <= copies[i].numLayers; j++) {
                    var layer = copies[i].layer(j), locked = layer.locked, layerName = layer.name;
                    layer.locked = false;
                    try {
                        if (layer instanceof AVLayer && layer.source instanceof CompItem && byId["$" + layer.source.id] !== undefined) {
                            layer.replaceSource(copies[byId["$" + layer.source.id]], false);
                            if (layer.name !== layerName) layer.name = layerName;
                        }
                        else if (layer instanceof AVLayer && !layer.nullLayer && layer.source &&
                            options.copySolidSources &&
                            layer.source instanceof FootageItem && aetoolkitCepIsSolid(layer.source)) {
                            var solid = layer.source, solidKey = "$" + solid.id, solidCopy = solidCopies[solidKey];
                            if (!solidCopy) {
                                var temporary = copies[i].layers.addSolid(solid.mainSource.color, solid.name + " Copy", solid.width, solid.height, solid.pixelAspect, copies[i].duration);
                                solidCopy = temporary.source;
                                createdSolids.push(solidCopy);
                                temporary.remove();
                                solidCopy.parentFolder = solid.parentFolder;
                                solidCopies[solidKey] = solidCopy;
                                report.solids++;
                            }
                            layer.replaceSource(solidCopy, false);
                            if (layer.name !== layerName) layer.name = layerName;
                        }
                        aetoolkitCepDuplicateExpressions(layer, names, report, options.copyExpressions !== false);
                    } finally { layer.locked = locked; }
                }
            }
            report.comps = copies.length;
        } catch (copyError) {
            for (i = copies.length - 1; i >= 0; i--) try { copies[i].remove(); } catch (removeError) {}
            for (i = createdSolids.length - 1; i >= 0; i--) try { createdSolids[i].remove(); } catch (removeSolidError) {}
            throw copyError;
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify(report);
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepCopyProjectItemNames() {
    try {
        var selected = app.project.selection, names = [], i;
        if (!selected.length) throw new Error("Select the source items in the Project panel first.");
        for (i = 0; i < selected.length; i++) names.push(selected[i].name);
        return AEToolkitJSON.stringify(names);
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepApplyProjectItemNames(jsonText) {
    try {
        var names = AEToolkitJSON.parse(jsonText), selected = app.project.selection, original = [], i, j, count, restored = true;
        if (!(names instanceof Array) || !names.length) throw new Error("Copy names first.");
        if (!selected.length) throw new Error("Select destination items in the Project panel first.");
        count = Math.min(names.length, selected.length);
        for (i = 0; i < count; i++) {
            if (typeof names[i] !== "string" || !names[i].length) throw new Error("The copied list contains an invalid item name.");
            original.push(selected[i].name);
        }
        // Use the captured selection: renaming can change the Project panel's sort order.
        app.beginUndoGroup("AE Toolkit CEP: Apply project item names");
        try {
            for (i = 0; i < count; i++) selected[i].name = names[i];
        } catch (renameError) {
            for (j = i; j >= 0; j--) {
                try { if (selected[j].name !== original[j]) selected[j].name = original[j]; }
                catch (restoreError) { restored = false; }
            }
            throw new Error("Could not apply names: " + renameError.toString() + (restored ? " Original names were restored." : " Use Undo to restore the original names."));
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ renamed: count, unusedNames: names.length - count, unchangedItems: selected.length - count });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepConformSelectedSolids() {
    try {
        var comp = app.project.activeItem, conformed = 0, layers, i, layer;
        if (!(comp instanceof CompItem)) throw new Error("Open a composition and select one or more solid layers.");
        layers = comp.selectedLayers;
        if (!layers || !layers.length) throw new Error("Select one or more solid layers in the active composition.");
        app.beginUndoGroup("AE Toolkit CEP: Conform solid layers");
        try {
            conformed = aetoolkitCepConformCompSolids(comp, layers);
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ conformed: conformed });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepAddTextLayer(comp, name, text, position, fontSize, opacity) {
    var layer = comp.layers.addText(text), textProperty, document;
    layer.name = name;
    try {
        textProperty = layer.property("ADBE Text Properties").property("ADBE Text Document");
        document = textProperty.value;
        document.fontSize = fontSize;
        document.fillColor = [1, 1, 1];
        document.justification = ParagraphJustification.LEFT_JUSTIFY;
        textProperty.setValue(document);
    } catch (textError) {}
    try { layer.transform.position.setValue(position); } catch (positionError) {}
    try { layer.opacity.setValue(opacity); } catch (opacityError) {}
    return layer;
}
function aetoolkitCepCreateCover(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), settings = aetoolkitCepCompDimensions(options), format = aetoolkitCepSafeName(options.format) || settings.width + "x" + settings.height, name = "COVER_" + format.replace(/\s+/g, "_") + "_01", comp, topLine, bottomLine, dateLine, spotLine;
        app.beginUndoGroup("AE Toolkit CEP: Create cover");
        try {
            comp = app.project.items.addComp(name, settings.width, settings.height, 1, settings.duration, settings.fps);
            comp.label = 14;
            try { comp.layers.addSolid([0.055, 0.075, 0.1], "Cover background", settings.width, settings.height, 1, settings.duration).moveToEnd(); } catch (backgroundError) {}
            topLine = aetoolkitCepSafeName(options.topLine);
            bottomLine = aetoolkitCepSafeName(options.bottomLine);
            dateLine = aetoolkitCepSafeName(options.date);
            spotLine = aetoolkitCepSafeName(options.spot);
            if (topLine) aetoolkitCepAddTextLayer(comp, "Cover top line", topLine, [settings.width * 0.1, settings.height * 0.35], Math.max(32, settings.width * 0.045), 100);
            if (bottomLine) aetoolkitCepAddTextLayer(comp, "Cover bottom line", bottomLine, [settings.width * 0.1, settings.height * 0.48], Math.max(22, settings.width * 0.028), 100);
            if (dateLine) aetoolkitCepAddTextLayer(comp, "Cover date", dateLine, [settings.width * 0.1, settings.height * 0.78], Math.max(18, settings.width * 0.018), 75);
            if (spotLine) aetoolkitCepAddTextLayer(comp, "Cover spot", spotLine, [settings.width * 0.1, settings.height * 0.86], Math.max(18, settings.width * 0.018), 75);
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ id: comp.id, name: comp.name });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepSetCheckerHold(layer, sourceComp, targetComp, frame) {
    var frameTime = frame / sourceComp.frameRate, maximum = Math.max(0, sourceComp.duration - sourceComp.frameDuration), remap;
    if (frameTime > maximum) frameTime = maximum;
    try {
        if (layer.canSetTimeRemapEnabled === false) return;
        layer.timeRemapEnabled = true;
        remap = layer.property("ADBE Time Remapping");
        remap.setValueAtTime(0, frameTime);
        remap.setValueAtTime(targetComp.duration, frameTime);
    } catch (remapError) {}
}
function aetoolkitCepCreateCheckers(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), width = aetoolkitCepNumber(options.width, "Width", 1, 30000, true), height = aetoolkitCepNumber(options.height, "Height", 1, 30000, true), frame = aetoolkitCepNumber(options.frame, "Frame", 0, 999999, true), comps = aetoolkitCepSelectedComps(), i, source, checker, sourceLayer;
        aetoolkitCepPrepareGuideFiles(options.guideAssets || {});
        app.beginUndoGroup("AE Toolkit CEP: Create checkers");
        try {
            for (i = 0; i < comps.length; i++) {
                source = comps[i];
                checker = app.project.items.addComp("CKR_" + aetoolkitCepPadNumber(i + 1, 2) + "_" + aetoolkitCepSafeName(source.name), width, height, source.pixelAspect || 1, source.duration, options.fps ? aetoolkitCepNumber(options.fps, "FPS", 1, 240, false) : source.frameRate);
                checker.label = 14;
                sourceLayer = checker.layers.add(source);
                try { sourceLayer.transform.position.setValue([width / 2, height / 2]); } catch (positionError) {}
                aetoolkitCepSetCheckerHold(sourceLayer, source, checker, frame);
                aetoolkitCepAddTextLayer(checker, "Checker info", source.name + "  |  frame " + frame + "  |  " + checker.frameRate + " fps", [10, height - 14], 13, 45);
                aetoolkitCepAddPresetGuides(checker, options.guideAssets || {});
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ created: comps.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepConsolidateFootage() {
    try {
        app.beginUndoGroup("AE Toolkit CEP: Consolidate footage");
        try { app.project.consolidateFootage(); }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ consolidated: true });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepRemoveUnusedFootage() {
    try {
        app.beginUndoGroup("AE Toolkit CEP: Remove unused footage");
        try { app.project.removeUnusedFootage(); }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ removed: true });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepReductionItems() {
    var items = [], selection = app.project.selection;
    function add(item) {
        var i;
        if (item instanceof FolderItem) { for (i = 1; i <= item.numItems; i++) add(item.item(i)); return; }
        if (!(item instanceof CompItem) && !(item instanceof FootageItem)) return;
        for (i = 0; i < items.length; i++) if (items[i].id === item.id) return;
        items.push(item);
    }
    for (var i = 0; i < selection.length; i++) add(selection[i]);
    return items;
}
function aetoolkitCepReduceProject() {
    try {
        var items = aetoolkitCepReductionItems();
        if (!items.length) throw new Error("Select one or more compositions or footage items to keep before reducing the project.");
        app.beginUndoGroup("AE Toolkit CEP: Reduce project");
        try { app.project.reduceProject(items); }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ kept: items.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepOpenCollectFiles() {
    try {
        var command = app.findMenuCommandId("Collect Files...");
        if (!command) command = app.findMenuCommandId("Collect Files\u2026");
        if (!command) throw new Error("The Collect Files command is not available in this After Effects language.");
        app.executeCommand(command);
        return "OK";
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepLikelyImageSequence(item) {
    var name = item.file && item.file.name || "", imageExtension = /\.(ai|bmp|dpx|exr|gif|iff|jpeg|jpg|png|psd|tga|tif|tiff)$/i.test(name);
    return imageExtension && item.mainSource && item.mainSource.isStill === false;
}
function aetoolkitCepUniqueCopyFile(folder, sourceFile) {
    var name = sourceFile.name, dot = name.lastIndexOf("."), base = dot > 0 ? name.substring(0, dot) : name, extension = dot > 0 ? name.substring(dot) : "", attempt = 0, target;
    do {
        target = new File(folder.fsName + "/" + base + (attempt ? "_" + aetoolkitCepPadNumber(attempt, 2) : "") + extension);
        attempt++;
    } while (target.exists && attempt < 10000);
    if (target.exists) throw new Error("Could not find an unused name for " + sourceFile.name);
    return target;
}
function aetoolkitCepLocalizeSelectedAssets(assetsPath) {
    var localized = 0, errors = [], destination, selection, i, item, source, target;
    try {
        if (!assetsPath) throw new Error("The active project has no Assets folder configured.");
        destination = aetoolkitCepEnsureFolder(String(assetsPath).replace(/[\\\/]+$/, "") + "/Localized");
        selection = app.project.selection;
        if (!selection.length) throw new Error("Select one or more file-based footage items before localizing assets.");
        app.beginUndoGroup("AE Toolkit CEP: Localize selected assets");
        try {
            for (i = 0; i < selection.length; i++) {
                item = selection[i];
                if (!(item instanceof FootageItem) || !item.file) { errors.push(item.name + ": not file-based footage."); continue; }
                if (!item.file.exists) { errors.push(item.name + ": source file is offline."); continue; }
                if (aetoolkitCepLikelyImageSequence(item)) { errors.push(item.name + ": image sequences are skipped; use Collect Files for sequences."); continue; }
                source = item.file;
                try {
                    target = aetoolkitCepUniqueCopyFile(destination, source);
                    if (!source.copy(target.fsName)) throw new Error("copy failed");
                    item.replace(target);
                    localized++;
                } catch (copyError) { errors.push(item.name + ": " + copyError.toString()); }
            }
        } finally { app.endUndoGroup(); }
    } catch (error) { errors.push(error.toString()); }
    return AEToolkitJSON.stringify({ localized: localized, errors: errors });
}
function aetoolkitCepOrganizerSnapshot() {
    var project = app.project, root = project.rootFolder, snapshot = { items: [], folders: [], protectedIds: {}, presetFolderIds: {}, selected: [] }, i, item, ancestor;
    for (i = 1; i <= project.numItems; i++) {
        item = project.item(i);
        if (item instanceof FolderItem) snapshot.folders.push(item); else snapshot.items.push(item);
        if (item.selected) snapshot.selected.push(item);
    }
    for (i = 0; i < snapshot.items.length; i++) {
        item = snapshot.items[i];
        if (item.selected) snapshot.protectedIds[item.id] = true;
        ancestor = item.parentFolder;
        while (ancestor && ancestor !== root) { if (ancestor.selected) { snapshot.protectedIds[item.id] = true; break; } ancestor = ancestor.parentFolder; }
    }
    for (i = 0; i < snapshot.folders.length; i++) {
        item = snapshot.folders[i];
        if (item.selected) snapshot.protectedIds[item.id] = true;
        ancestor = item.parentFolder;
        while (ancestor && ancestor !== root) { if (ancestor.selected) { snapshot.protectedIds[item.id] = true; break; } ancestor = ancestor.parentFolder; }
    }
    return snapshot;
}
function aetoolkitCepOrganizerFolder(snapshot, name, parent) {
    var i, item;
    parent = parent || app.project.rootFolder;
    for (i = 1; i <= parent.numItems; i++) {
        item = parent.item(i);
        if (item instanceof FolderItem && item.name === name && !snapshot.protectedIds[item.id]) { snapshot.presetFolderIds[item.id] = true; return item; }
    }
    item = app.project.items.addFolder(name);
    item.parentFolder = parent;
    snapshot.folders.push(item);
    snapshot.presetFolderIds[item.id] = true;
    return item;
}
function aetoolkitCepOrganizerExtension(item) {
    var name = "", dot;
    try { name = item.file ? item.file.name : item.name; } catch (error) {}
    dot = name.lastIndexOf(".");
    return dot < 0 ? "" : name.substring(dot + 1).toLowerCase();
}
function aetoolkitCepIsSolid(item) {
    try {
        var source = item.mainSource, color;
        if (typeof SolidSource !== "undefined" && source instanceof SolidSource) return true;
        // Some host objects do not pass instanceof; only generated solid sources expose an RGB color.
        if (!source || item.file || source.isStill !== true) return false;
        color = source.color;
        return !!color && color.length === 3 && typeof color[0] === "number" && typeof color[1] === "number" && typeof color[2] === "number";
    } catch (error) { return false; }
}
function aetoolkitCepIsStill(item) {
    try { return !!item.mainSource.isStill; } catch (error) { return false; }
}
function aetoolkitCepLiftSelectedItems(snapshot) {
    var root = app.project.rootFolder;
    for (var i = 0; i < snapshot.selected.length; i++) snapshot.selected[i].parentFolder = root;
}
function aetoolkitCepOrganizeBasic(snapshot) {
    var comps = aetoolkitCepOrganizerFolder(snapshot, "Comps"), precomps = aetoolkitCepOrganizerFolder(snapshot, "PreComps"), footage = aetoolkitCepOrganizerFolder(snapshot, "Footage"), images = aetoolkitCepOrganizerFolder(snapshot, "Images"), solids = aetoolkitCepOrganizerFolder(snapshot, "Solids"), moved = 0, item;
    for (var i = 0; i < snapshot.items.length; i++) {
        item = snapshot.items[i];
        if (snapshot.protectedIds[item.id]) continue;
        if (item instanceof CompItem) item.parentFolder = item.usedIn && item.usedIn.length ? precomps : comps;
        else if (item instanceof FootageItem) item.parentFolder = aetoolkitCepIsSolid(item) ? solids : aetoolkitCepIsStill(item) ? images : footage;
        else continue;
        moved++;
    }
    return moved;
}
function aetoolkitCepOrganizeDms(snapshot, ratio) {
    var comps = aetoolkitCepOrganizerFolder(snapshot, "1_COMPS"), precomps = aetoolkitCepOrganizerFolder(snapshot, "2_PRE_COMPS"), gfx = aetoolkitCepOrganizerFolder(snapshot, "3_GFX"), footage = aetoolkitCepOrganizerFolder(snapshot, "4_FOOTAGE"), compRatio = aetoolkitCepOrganizerFolder(snapshot, ratio, comps), precompRatio = aetoolkitCepOrganizerFolder(snapshot, ratio, precomps), footageRatio = aetoolkitCepOrganizerFolder(snapshot, ratio, footage), solids = aetoolkitCepOrganizerFolder(snapshot, "SOLIDS", gfx), moved = 0, item, ext, destination;
    for (var i = 0; i < snapshot.items.length; i++) {
        item = snapshot.items[i];
        if (snapshot.protectedIds[item.id]) continue;
        if (item instanceof CompItem) destination = item.usedIn && item.usedIn.length ? precompRatio : compRatio;
        else if (item instanceof FootageItem) {
            if (aetoolkitCepIsSolid(item)) destination = solids;
            else {
                ext = aetoolkitCepOrganizerExtension(item);
                if (!aetoolkitCepIsStill(item) && (/^(wav|aif|aiff|mp3|m4a|aac)$/.test(ext) || item.hasAudio && !item.hasVideo)) destination = footageRatio;
                else if (!aetoolkitCepIsStill(item) && /^(mov|mp4|mxf|avi)$/.test(ext)) destination = footageRatio;
                else destination = aetoolkitCepOrganizerFolder(snapshot, (ext === "jpg" ? "JPEG" : ext === "tiff" ? "TIF" : ext ? ext.toUpperCase() : "OTHER"), gfx);
            }
        } else continue;
        item.parentFolder = destination;
        moved++;
    }
    return moved;
}
function aetoolkitCepRemoveEmptyOrganizerFolders(snapshot) {
    var root = app.project.rootFolder, folders = [], removed = 0, i, folder, ancestor, depth;
    for (i = 0; i < snapshot.folders.length; i++) {
        folder = snapshot.folders[i];
        if (folder === root || snapshot.protectedIds[folder.id] || (snapshot.presetFolderIds && snapshot.presetFolderIds[folder.id])) continue;
        depth = 0; ancestor = folder.parentFolder;
        while (ancestor && ancestor !== root) { depth++; ancestor = ancestor.parentFolder; }
        folders.push({ folder: folder, depth: depth });
    }
    // Remove children first, so newly empty parents are handled in the same pass.
    folders.sort(function (a, b) { return b.depth - a.depth; });
    for (i = 0; i < folders.length; i++) {
        folder = folders[i].folder;
        if (folder.numItems === 0) { folder.remove(); removed++; }
    }
    return removed;
}
function aetoolkitCepOrganizeProject(preset) {
    try {
        var allowed = { basic: true, "dms-16x9": true, "dms-9x16": true, "dms-4x5": true, "dms-1x1": true }, snapshot, moved, removedFolders;
        if (!allowed[preset]) throw new Error("Choose an organizer preset.");
        app.beginUndoGroup("AE Toolkit CEP: Organize project");
        try {
            snapshot = aetoolkitCepOrganizerSnapshot();
            aetoolkitCepLiftSelectedItems(snapshot);
            if (preset === "basic") moved = aetoolkitCepOrganizeBasic(snapshot);
            else moved = aetoolkitCepOrganizeDms(snapshot, preset.substring(4));
            removedFolders = aetoolkitCepRemoveEmptyOrganizerFolders(snapshot);
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ moved: moved, selectedAtRoot: snapshot.selected.length, removedFolders: removedFolders });
    } catch (error) { return "ERROR: " + error.toString(); }
}

/*
 * Comp Cleanup is deliberately conservative. The graph is built from the
 * public Layer/Property API only; unsupported inspection becomes AMBIGUOUS.
 * Layer references are discovered by PropertyValueType.LAYER_INDEX, so the
 * analyzer does not depend on localized effect names or a fixed effect list.
 */
function aetoolkitCepCleanupIsComp(item) {
    try { if (typeof CompItem !== "undefined" && item instanceof CompItem) return true; } catch (compTypeError) {}
    return !!(item && item.layer && item.numLayers !== undefined);
}
function aetoolkitCepCleanupId(value, fallback) {
    try { if (value !== undefined && value !== null && String(value) !== "") return String(value); } catch (idError) {}
    return String(fallback);
}
function aetoolkitCepCleanupLayerType(layer) {
    var source = null;
    try { if (layer.cameraLayer) return "camera"; } catch (cameraError) {}
    try { if (layer.lightLayer) return "light"; } catch (lightError) {}
    try { if (layer.nullLayer) return "null"; } catch (nullError) {}
    try { if (layer.adjustmentLayer) return "adjustment"; } catch (adjustmentError) {}
    try { if (layer.source) source = layer.source; } catch (sourceError) {}
    if (aetoolkitCepCleanupIsComp(source)) return "precomp";
    try { if (typeof TextLayer !== "undefined" && layer instanceof TextLayer) return "text"; } catch (textError) {}
    try { if (typeof ShapeLayer !== "undefined" && layer instanceof ShapeLayer) return "shape"; } catch (shapeError) {}
    try { if (source && typeof SolidSource !== "undefined" && source.mainSource instanceof SolidSource) return "solid"; } catch (solidError) {}
    try { if (source && source.mainSource && source.mainSource.isStill) return "still"; } catch (stillError) {}
    return "layer";
}
function aetoolkitCepCleanupCompRecord(graph, comp) {
    var id, existing = null, record, i, layer, layerId, layerRecord;
    if (!graph.compByRef) graph.compByRef = [];
    for (i = 0; i < graph.compByRef.length; i++) if (graph.compByRef[i].ref === comp) return graph.compByRef[i].record;
    id = aetoolkitCepCleanupId(comp && comp.id, "comp-" + graph.compositions.length); existing = graph.compById[id];
    if (existing) return existing;
    record = { id: id, name: String(comp.name || id), ref: comp, layers: [], byIndex: {}, consumers: [], sharedExternal: false, unsafeForDeletion: false, root: false };
    graph.compById[id] = record; graph.compositions.push(record); graph.compByRef.push({ ref: comp, record: record });
    for (i = 1; i <= Number(comp.numLayers || 0); i++) {
        try {
            layer = comp.layer(i); layerId = null;
            try { layerId = layer.id; } catch (layerIdError) {}
            layerRecord = { key: id + "#" + aetoolkitCepCleanupId(layerId, "index-" + i), id: layerId === null || layerId === undefined ? "" : String(layerId), index: i, name: String(layer.name || ("Layer " + i)), type: aetoolkitCepCleanupLayerType(layer), ref: layer, source: null, sourceComp: null, enabled: layer.enabled !== false, videoEnabled: layer.videoEnabled !== false, shy: false, solo: false, guide: false, adjustment: false, locked: false, parent: null, matte: null, effectDependencies: [], reasons: [], edges: [], incoming: [], required: false, expressionState: "none", inspectionFailed: false, marked: false, classification: "AMBIGUOUS" };
            try { layerRecord.source = layer.source || null; } catch (layerSourceError) {}
            if (aetoolkitCepCleanupIsComp(layerRecord.source)) layerRecord.sourceComp = aetoolkitCepCleanupCompRecord(graph, layerRecord.source);
            try { layerRecord.guide = !!layer.guideLayer; } catch (guideError) {}
            try { layerRecord.adjustment = !!layer.adjustmentLayer; } catch (layerAdjustmentError) {}
            try { layerRecord.locked = !!layer.locked; } catch (lockedError) {}
            try { layerRecord.shy = !!layer.shy; } catch (shyError) {}
            try { layerRecord.solo = !!layer.solo; } catch (soloError) {}
            try { layerRecord.parent = layer.parent || null; } catch (parentError) {}
            record.layers.push(layerRecord); record.byIndex[i] = layerRecord;
        } catch (layerError) { graph.diagnostics.push(record.name + ": could not inspect layer " + i + ": " + layerError.toString()); record.unsafeForDeletion = true; }
    }
    return record;
}
function aetoolkitCepCleanupAddReason(record, reason) {
    var i;
    if (!record || !reason) return;
    for (i = 0; i < record.reasons.length; i++) if (record.reasons[i] === reason) return;
    record.reasons.push(reason);
}
function aetoolkitCepCleanupLayerRecord(compRecord, layer) {
    var i, id;
    if (!compRecord || !layer) return null;
    try { id = layer.id; } catch (idError) { id = null; }
    if (id !== null && id !== undefined) for (i = 0; i < compRecord.layers.length; i++) if (String(compRecord.layers[i].id) === String(id)) return compRecord.layers[i];
    try { return compRecord.byIndex[layer.index] || null; } catch (indexError) { return null; }
}
function aetoolkitCepCleanupAddEdge(graph, from, target, kind, reason) {
    var edge, i;
    if (!from || !target) return;
    edge = { from: from.key, to: target.key, kind: kind, reason: reason };
    for (i = 0; i < from.edges.length; i++) if (from.edges[i].to === edge.to && from.edges[i].kind === edge.kind) return;
    from.edges.push(edge); target.incoming.push(edge); if (kind === "effect-layer") from.effectDependencies.push({ target: target.key, reason: reason }); from.required = true; aetoolkitCepCleanupAddReason(from, reason); aetoolkitCepCleanupAddReason(target, reason);
}
function aetoolkitCepCleanupLayerIndexType(property) {
    var expected = null, actual = null;
    try { actual = property.propertyValueType; } catch (valueTypeError) { return false; }
    try { if (typeof PropertyValueType !== "undefined") expected = PropertyValueType.LAYER_INDEX; } catch (propertyTypeError) {}
    if (expected !== null && actual === expected) return true;
    try { return String(actual).toUpperCase() === "LAYER_INDEX"; } catch (stringTypeError) { return false; }
}
function aetoolkitCepCleanupFindCompByName(graph, name) {
    var i;
    for (i = 0; i < graph.compositions.length; i++) if (graph.compositions[i].name === name) return graph.compositions[i];
    return null;
}
function aetoolkitCepCleanupExpressionLayer(graph, compRecord, layerRecord, compName, layerName, kind, expression) {
    var text = String(expression || ""), match, targetComp, target, indexMatch, namedMatch, expressionPath, resolved = false, hasReference = false;
    if (!text) return;
    try {
        namedMatch = /thisComp\s*\.\s*layer\s*\(\s*["']([^"']+)["']\s*\)/g;
        while ((match = namedMatch.exec(text)) !== null) { target = aetoolkitCepCleanupLayerRecord(compRecord, compRecord.ref.layer(match[1])); if (target) { expressionPath = layerRecord.name + " expression -> thisComp.layer(\"" + match[1] + "\")"; aetoolkitCepCleanupAddEdge(graph, layerRecord, target, "expression", expressionPath); resolved = true; } else { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; aetoolkitCepCleanupAddReason(layerRecord, "Expression references an unresolved layer named " + match[1]); } hasReference = true; }
        indexMatch = /thisComp\s*\.\s*layer\s*\(\s*(\d+)\s*\)/g;
        while ((match = indexMatch.exec(text)) !== null) { target = compRecord.byIndex[Number(match[1])]; compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; if (target) { aetoolkitCepCleanupAddEdge(graph, layerRecord, target, "expression-index", layerRecord.name + " expression references layer index " + match[1]); } aetoolkitCepCleanupAddReason(layerRecord, "Expression uses a layer index; cleanup is conservatively disabled for this composition."); hasReference = true; }
        namedMatch = /comp\s*\(\s*["']([^"']+)["']\s*\)\s*\.\s*layer\s*\(\s*["']([^"']+)["']\s*\)/g;
        while ((match = namedMatch.exec(text)) !== null) { targetComp = aetoolkitCepCleanupFindCompByName(graph, match[1]); if (targetComp) { target = aetoolkitCepCleanupLayerRecord(targetComp, targetComp.ref.layer(match[2])); if (target) { aetoolkitCepCleanupAddEdge(graph, layerRecord, target, "expression", layerRecord.name + " expression references " + match[1] + ".layer(\"" + match[2] + "\")"); resolved = true; } } if (!targetComp || !target) { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; aetoolkitCepCleanupAddReason(layerRecord, "Expression references an unresolved composition or layer."); } hasReference = true; }
        if (/\bcomp\s*\(/.test(text) && !resolved) { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; aetoolkitCepCleanupAddReason(layerRecord, "Expression references a composition dynamically or by an unresolved name."); hasReference = true; }
        if (/\bfootage\s*\(/.test(text)) { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; aetoolkitCepCleanupAddReason(layerRecord, "Expression references project footage; the dependency cannot be proven from the layer API."); hasReference = true; }
        if (/\b(?:thisComp|thisLayer|parent)\b/.test(text)) { if (layerRecord.expressionState !== "ambiguous") layerRecord.expressionState = "resolved"; hasReference = true; }
        if (hasReference && layerRecord.expressionState === "none") layerRecord.expressionState = "ambiguous";
        if (layerRecord.expressionState === "ambiguous") layerRecord.inspectionFailed = true;
    } catch (expressionError) { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Expression analysis failed; the layer was preserved."); graph.diagnostics.push(compName + "/" + layerName + ": expression inspection failed: " + expressionError.toString()); }
}
function aetoolkitCepCleanupWalkProperty(graph, compRecord, layerRecord, property, path) {
    var value, target, count, i, child, childName, expression;
    try {
        if (aetoolkitCepCleanupLayerIndexType(property)) { value = property.value; if (Number(value) > 0) { target = compRecord.byIndex[Number(value)]; if (target) aetoolkitCepCleanupAddEdge(graph, layerRecord, target, "effect-layer", layerRecord.name + " -> " + path + " references layer " + target.name); else { compRecord.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "An effect references an unresolved layer index at " + path); } } }
    } catch (layerReferenceError) { compRecord.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Could not resolve a layer-reference property at " + path); graph.diagnostics.push(compRecord.name + "/" + layerRecord.name + ": " + path + " inspection failed: " + layerReferenceError.toString()); }
    try { if (property.expressionEnabled && property.expression) aetoolkitCepCleanupExpressionLayer(graph, compRecord, layerRecord, compRecord.name, layerRecord.name, path, property.expression); } catch (expressionError) { compRecord.unsafeForDeletion = true; layerRecord.expressionState = "ambiguous"; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Expression inspection failed at " + path); }
    try { count = Number(property.numProperties || 0); for (i = 1; i <= count; i++) { child = property.property(i); childName = "property " + i; try { childName = child.name || child.matchName || childName; } catch (childNameError) {} aetoolkitCepCleanupWalkProperty(graph, compRecord, layerRecord, child, path + " > " + childName); } } catch (childrenError) { compRecord.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Could not inspect the complete property hierarchy at " + path); graph.diagnostics.push(compRecord.name + "/" + layerRecord.name + ": property hierarchy inspection failed: " + childrenError.toString()); }
}
function aetoolkitCepCleanupTrackMatte(layer, comp) {
    var matte = null, noMatte = null;
    try { matte = layer.trackMatteLayer || null; } catch (modernMatteError) {}
    if (!matte) {
        try { if (typeof TrackMatteType !== "undefined") noMatte = TrackMatteType.NO_TRACK_MATTE; } catch (matteTypeError) {}
        try { if (layer.trackMatteType !== undefined && (noMatte === null || layer.trackMatteType !== noMatte) && layer.index > 1 && comp) matte = comp.layer(layer.index - 1); } catch (legacyMatteError) {}
    }
    return matte;
}
function aetoolkitCepCleanupMark(graph, record, reason) {
    var i, edge, target;
    if (!record) return;
    record.marked = true; record.required = true; record.classification = "KEEP"; aetoolkitCepCleanupAddReason(record, reason);
    for (i = 0; i < record.edges.length; i++) { edge = record.edges[i]; target = graph.layerByKey[edge.to]; if (target && !target.marked) aetoolkitCepCleanupMark(graph, target, edge.reason); }
}
function aetoolkitCepCleanupCollectGraph(rootComp) {
    var graph = { root: null, compositions: [], compById: {}, compByRef: [], layerByKey: {}, diagnostics: [], hierarchy: {}, propertyTypeAvailable: false }, project = app.project, i, j, item, compRecord, queue, current, layerRecord, sourceRecord, consumers, rootId, noMatte, effectGroup, propCount, parentRecord, matte, edge;
    if (!aetoolkitCepCleanupIsComp(rootComp)) throw new Error("Open a composition before analyzing cleanup.");
    try { if (typeof PropertyValueType !== "undefined" && PropertyValueType.LAYER_INDEX !== undefined) graph.propertyTypeAvailable = true; } catch (propertyTypeError) {}
    for (i = 1; i <= Number(project.numItems || 0); i++) { item = project.item(i); if (aetoolkitCepCleanupIsComp(item)) aetoolkitCepCleanupCompRecord(graph, item); }
    compRecord = aetoolkitCepCleanupCompRecord(graph, rootComp); rootId = compRecord.id; graph.root = compRecord; compRecord.root = true;
    for (i = 0; i < graph.compositions.length; i++) for (j = 0; j < graph.compositions[i].layers.length; j++) { layerRecord = graph.compositions[i].layers[j]; graph.layerByKey[layerRecord.key] = layerRecord; }
    for (i = 0; i < graph.compositions.length; i++) for (j = 0; j < graph.compositions[i].layers.length; j++) { layerRecord = graph.compositions[i].layers[j]; if (layerRecord.sourceComp) { sourceRecord = layerRecord.sourceComp; sourceRecord.consumers.push({ comp: graph.compositions[i], layer: layerRecord }); } }
    queue = [compRecord]; graph.hierarchy[rootId] = true;
    while (queue.length) { current = queue.shift(); for (i = 0; i < current.layers.length; i++) if (current.layers[i].sourceComp && !graph.hierarchy[current.layers[i].sourceComp.id]) { graph.hierarchy[current.layers[i].sourceComp.id] = true; queue.push(current.layers[i].sourceComp); } }
    if (!graph.propertyTypeAvailable) for (i = 0; i < graph.compositions.length; i++) if (graph.hierarchy[graph.compositions[i].id]) { graph.compositions[i].unsafeForDeletion = true; graph.diagnostics.push(graph.compositions[i].name + ": PropertyValueType.LAYER_INDEX is unavailable; cleanup is analysis-only."); }
    for (i = 0; i < graph.compositions.length; i++) { current = graph.compositions[i]; if (!graph.hierarchy[current.id]) continue; for (j = 0; j < current.consumers.length; j++) if (!graph.hierarchy[current.consumers[j].comp.id]) { current.sharedExternal = true; current.unsafeForDeletion = true; break; } }
    for (i = 0; i < graph.compositions.length; i++) {
        current = graph.compositions[i]; if (!graph.hierarchy[current.id]) continue;
        for (j = 0; j < current.layers.length; j++) {
            layerRecord = current.layers[j];
            if (layerRecord.parent) { parentRecord = aetoolkitCepCleanupLayerRecord(current, layerRecord.parent); if (parentRecord) aetoolkitCepCleanupAddEdge(graph, layerRecord, parentRecord, "parent", layerRecord.name + " is parented to " + parentRecord.name); else { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Parent relationship could not be resolved."); } }
            matte = aetoolkitCepCleanupTrackMatte(layerRecord.ref, current.ref); if (matte) { parentRecord = aetoolkitCepCleanupLayerRecord(current, matte); if (parentRecord) { layerRecord.matte = parentRecord.key; aetoolkitCepCleanupAddEdge(graph, layerRecord, parentRecord, "track-matte", parentRecord.name + " is a track matte for " + layerRecord.name); } else { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Track matte relationship could not be resolved."); } }
            try { effectGroup = layerRecord.ref.property("ADBE Effect Parade"); propCount = effectGroup ? Number(effectGroup.numProperties || 0) : 0; for (var k = 1; k <= propCount; k++) { var effectProperty = effectGroup.property(k); try { if (effectProperty && effectProperty.numProperties === undefined && effectProperty.propertyValueType === undefined) { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "An effect exposes opaque data that After Effects did not make inspectable."); } } catch (opaqueEffectError) { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "An effect's property metadata could not be inspected."); } aetoolkitCepCleanupWalkProperty(graph, current, layerRecord, effectProperty, "Effect " + k); } } catch (effectError) { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Effect hierarchy could not be inspected."); graph.diagnostics.push(current.name + "/" + layerRecord.name + ": effect inspection failed: " + effectError.toString()); }
            try { aetoolkitCepCleanupWalkProperty(graph, current, layerRecord, layerRecord.ref, "Layer properties"); } catch (layerPropertyError) { current.unsafeForDeletion = true; layerRecord.inspectionFailed = true; aetoolkitCepCleanupAddReason(layerRecord, "Layer property hierarchy could not be inspected."); }
            if (layerRecord.expressionState === "ambiguous") { current.unsafeForDeletion = true; layerRecord.classification = "AMBIGUOUS"; }
            if (layerRecord.guide) { layerRecord.required = true; aetoolkitCepCleanupAddReason(layerRecord, "Guide layer preserved conservatively."); }
            if (layerRecord.adjustment) { layerRecord.required = true; aetoolkitCepCleanupAddReason(layerRecord, "Adjustment layer can affect layers below it."); }
            if (layerRecord.type === "camera" || layerRecord.type === "light") { layerRecord.required = true; aetoolkitCepCleanupAddReason(layerRecord, "Camera/light scene dependency preserved conservatively."); }
            if (layerRecord.type === "null" && layerRecord.enabled) { layerRecord.classification = "AMBIGUOUS"; aetoolkitCepCleanupAddReason(layerRecord, "Enabled null may drive transforms or expressions."); }
            if (layerRecord.edges.length) {
                var nonParentDependency = false;
                for (var edgeIndex = 0; edgeIndex < layerRecord.edges.length; edgeIndex++) if (layerRecord.edges[edgeIndex].kind !== "parent") { nonParentDependency = true; break; }
                if (nonParentDependency || (layerRecord.enabled && layerRecord.videoEnabled)) layerRecord.required = true;
                else layerRecord.required = false;
            }
        }
    }
    for (i = 0; i < graph.compositions.length; i++) { current = graph.compositions[i]; if (!graph.hierarchy[current.id]) continue; for (j = 0; j < current.layers.length; j++) { layerRecord = current.layers[j]; if (layerRecord.enabled && layerRecord.type !== "null" && layerRecord.type !== "camera" && layerRecord.type !== "light") aetoolkitCepCleanupMark(graph, layerRecord, "Enabled layer can contribute to the composition output."); else if (layerRecord.type === "camera" || layerRecord.type === "light" || layerRecord.guide || layerRecord.adjustment || layerRecord.required) aetoolkitCepCleanupMark(graph, layerRecord, layerRecord.reasons.length ? layerRecord.reasons[0] : "Layer is required by the composition."); } }
    for (i = 0; i < graph.compositions.length; i++) { current = graph.compositions[i]; if (!graph.hierarchy[current.id]) continue; if (current.sharedExternal) for (j = 0; j < current.layers.length; j++) { layerRecord = current.layers[j]; if (!layerRecord.marked) { layerRecord.classification = "AMBIGUOUS"; aetoolkitCepCleanupAddReason(layerRecord, "Shared precomp has consumers outside the analyzed composition hierarchy."); } }
        for (j = 0; j < current.layers.length; j++) { layerRecord = current.layers[j]; if (layerRecord.marked) continue; if (current.unsafeForDeletion || layerRecord.inspectionFailed || layerRecord.expressionState === "ambiguous") { layerRecord.classification = "AMBIGUOUS"; if (!layerRecord.reasons.length) aetoolkitCepCleanupAddReason(layerRecord, "The composition contains an unresolved dependency."); } else if (layerRecord.locked) { layerRecord.classification = "AMBIGUOUS"; aetoolkitCepCleanupAddReason(layerRecord, "Layer is locked and cannot be removed safely."); } else if (!layerRecord.enabled || !layerRecord.videoEnabled) { layerRecord.classification = "SAFE_TO_REMOVE"; aetoolkitCepCleanupAddReason(layerRecord, "Video disabled; no incoming dependencies, expressions, matte, or parent relationship discovered."); } else { layerRecord.classification = "AMBIGUOUS"; aetoolkitCepCleanupAddReason(layerRecord, "The layer could not be proven removable from the available AE layer API."); } }
    }
    return graph;
}
function aetoolkitCepCleanupSummary(graph) {
    var summary = { rootComposition: { id: graph.root.id, name: graph.root.name }, compositionsAnalyzed: 0, layersAnalyzed: 0, safeToRemove: 0, protectedByDependencies: 0, ambiguous: 0, potentialLayersRemovable: 0, compositions: [], diagnostics: graph.diagnostics.slice(0, 80), propertyTypeAvailable: graph.propertyTypeAvailable }, i, j, comp, layer, copy;
    for (i = 0; i < graph.compositions.length; i++) { comp = graph.compositions[i]; if (!graph.hierarchy[comp.id]) continue; summary.compositionsAnalyzed++; copy = { id: comp.id, name: comp.name, sharedExternal: comp.sharedExternal, unsafeForDeletion: comp.unsafeForDeletion, layers: [] }; for (j = 0; j < comp.layers.length; j++) { layer = comp.layers[j]; summary.layersAnalyzed++; if (layer.classification === "SAFE_TO_REMOVE") { summary.safeToRemove++; summary.potentialLayersRemovable++; } else if (layer.classification === "KEEP") summary.protectedByDependencies++; else summary.ambiguous++; copy.layers.push({ key: layer.key, id: layer.id, index: layer.index, name: layer.name, type: layer.type, enabled: layer.enabled, videoEnabled: layer.videoEnabled, shy: layer.shy, solo: layer.solo, classification: layer.classification, reasons: layer.reasons.slice(0), sourceComp: layer.sourceComp ? layer.sourceComp.name : "" }); } summary.compositions.push(copy); }
    return summary;
}
function aetoolkitCepAnalyzeCompositionCleanup() {
    try { return AEToolkitJSON.stringify(aetoolkitCepCleanupSummary(aetoolkitCepCleanupCollectGraph(app.project.activeItem))); } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepExecuteCompositionCleanup(argument) {
    var graph, candidates = [], selected = null, payload = null, i, j, comp, layer, removed = 0, skipped = [], candidate;
    try {
        if (argument) { try { payload = AEToolkitJSON.parse(String(argument)); } catch (selectionParseError) { throw new Error("Invalid cleanup selection."); } }
        if (payload && payload.selected instanceof Array) { selected = {}; for (i = 0; i < payload.selected.length; i++) selected[String(payload.selected[i])] = true; }
        graph = aetoolkitCepCleanupCollectGraph(app.project.activeItem);
        for (i = 0; i < graph.compositions.length; i++) { comp = graph.compositions[i]; if (!graph.hierarchy[comp.id] || comp.sharedExternal || comp.unsafeForDeletion) continue; for (j = 0; j < comp.layers.length; j++) { layer = comp.layers[j]; if (layer.classification === "SAFE_TO_REMOVE" && (!selected || selected[layer.key])) candidates.push({ comp: comp, layer: layer }); } }
        candidates.sort(function (first, second) { if (first.comp.id === second.comp.id) return second.layer.index - first.layer.index; return first.comp.id < second.comp.id ? -1 : 1; });
        if (!candidates.length) throw new Error("No layers are currently safe to remove.");
        app.beginUndoGroup("Toolbox - Comp Cleanup");
        try { for (i = 0; i < candidates.length; i++) { candidate = candidates[i]; try { if (candidate.layer.ref.locked) { skipped.push(candidate.comp.name + "/" + candidate.layer.name + ": locked"); continue; } candidate.layer.ref.remove(); removed++; } catch (removeError) { skipped.push(candidate.comp.name + "/" + candidate.layer.name + ": " + removeError.toString()); } } } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ removed: removed, skipped: skipped, compositions: graph.compositions.length, layers: graph.compositions.length ? aetoolkitCepCleanupSummary(graph).layersAnalyzed : 0 });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepActiveCompLayers(minimum) {
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) throw new Error("Open a composition and select layer" + (minimum === 1 ? "." : "s."));
    if (!comp.selectedLayers || comp.selectedLayers.length < minimum) throw new Error("Select " + (minimum === 1 ? "at least one layer." : "at least " + minimum + " layers."));
    return { comp: comp, layers: comp.selectedLayers };
}
function aetoolkitCepAdjustSelectedCompFrames(value) {
    try {
        var frames = aetoolkitCepNumber(value, "Frame change", -9999, 9999, true), comps = aetoolkitCepSelectedComps(), changed = 0, duration, minimum;
        if (frames === 0) throw new Error("Enter a non-zero frame change.");
        app.beginUndoGroup("AE Toolkit CEP: Adjust composition duration");
        try {
            for (var i = 0; i < comps.length; i++) {
                minimum = comps[i].frameDuration || 1 / comps[i].frameRate;
                duration = comps[i].duration + frames / comps[i].frameRate;
                comps[i].duration = Math.max(minimum, duration);
                changed++;
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: changed });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepSetSelectedCompDuration(value) {
    try {
        var requested = aetoolkitCepNumber(value, "Duration", 0.001, 86400, false), comps = aetoolkitCepSelectedComps(), changed = 0, minimum;
        app.beginUndoGroup("AE Toolkit CEP: Set composition duration");
        try {
            for (var i = 0; i < comps.length; i++) {
                minimum = comps[i].frameDuration || 1 / comps[i].frameRate;
                comps[i].duration = Math.max(minimum, requested);
                changed++;
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: changed });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepFadeMarkerProperty(layer) {
    return layer.property("ADBE Marker") || layer.property("Marker");
}
function aetoolkitCepFadeMarkerTime(layer, comment, defaultTime) {
    var markers = aetoolkitCepFadeMarkerProperty(layer), i, value;
    if (!markers) throw new Error("Layer markers are unavailable.");
    for (i = 1; i <= markers.numKeys; i++) {
        value = markers.keyValue(i);
        if (value && value.comment === comment) return markers.keyTime(i);
    }
    markers.setValueAtTime(defaultTime, new MarkerValue(comment));
    return defaultTime;
}
function aetoolkitCepFadeExpression() {
    return 'var markers = thisLayer.marker; if (!markers.numKeys) value; else { var fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd; try { fadeInStart = markers.key("fadeIn_start").time; } catch(e) { fadeInStart = -1; } try { fadeInEnd = markers.key("fadeIn_end").time; } catch(e) { fadeInEnd = -1; } try { fadeOutStart = markers.key("fadeOut_start").time; } catch(e) { fadeOutStart = thisLayer.outPoint + 1; } try { fadeOutEnd = markers.key("fadeOut_end").time; } catch(e) { fadeOutEnd = thisLayer.outPoint + 1; } if (time < fadeInStart) 0; else if (time < fadeInEnd) linear(time, fadeInStart, fadeInEnd, 0, 100); else if (time < fadeOutStart) 100; else if (time < fadeOutEnd) linear(time, fadeOutStart, fadeOutEnd, 100, 0); else 0; }';
}
function aetoolkitCepFadeSelectedLayers(jsonText) {
    try {
        var options = jsonText ? AEToolkitJSON.parse(jsonText) : {}, direction = options.direction, context = aetoolkitCepActiveCompLayers(1), frameRate = context.comp.frameRate || 24, duration = 10 / frameRate, changed = 0, skipped = [], i, layer, start, end;
        if (direction !== "in" && direction !== "out") throw new Error("Choose a fade direction.");
        app.beginUndoGroup("AE Toolkit CEP: Fade selected layers");
        try {
            for (i = 0; i < context.layers.length; i++) {
                layer = context.layers[i];
                try {
                    if (direction === "in") {
                        start = aetoolkitCepFadeMarkerTime(layer, "fadeIn_start", layer.inPoint);
                        end = aetoolkitCepFadeMarkerTime(layer, "fadeIn_end", Math.min(layer.outPoint, layer.inPoint + duration));
                    } else {
                        end = aetoolkitCepFadeMarkerTime(layer, "fadeOut_end", layer.outPoint);
                        start = aetoolkitCepFadeMarkerTime(layer, "fadeOut_start", Math.max(layer.inPoint, layer.outPoint - duration));
                    }
                    if (end <= start) throw new Error("The layer is too short for a fade marker pair.");
                    layer.opacity.setValueAtTime(start, direction === "in" ? 0 : 100);
                    layer.opacity.setValueAtTime(end, direction === "in" ? 100 : 0);
                    layer.opacity.expression = aetoolkitCepFadeExpression();
                    changed++;
                } catch (layerError) { skipped.push(layer.name + ": " + layerError.toString()); }
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: changed, skipped: skipped, markerDriven: true });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepSequenceSelectedLayers() {
    try {
        var context = aetoolkitCepActiveCompLayers(1), layers = [], i, current = context.comp.time, duration, offset;
        for (i = 0; i < context.layers.length; i++) layers.push(context.layers[i]);
        layers.sort(function (first, second) { return first.inPoint - second.inPoint || first.index - second.index; });
        app.beginUndoGroup("AE Toolkit CEP: Sequence layers");
        try {
            for (i = 0; i < layers.length; i++) {
                duration = layers[i].outPoint - layers[i].inPoint;
                offset = layers[i].inPoint - layers[i].startTime;
                layers[i].startTime = current - offset;
                current += duration;
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: layers.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepCurveValueDelta(first, second, dimension, dimensions) {
    var i, delta, total = 0;
    if (typeof first === "number" && typeof second === "number") return Math.abs(second - first);
    if (!first || !second || first.length === undefined || second.length === undefined) throw new Error("Unsupported keyframe value");
    if (dimensions === 1) {
        for (i = 0; i < first.length && i < second.length; i++) { delta = Number(second[i]) - Number(first[i]); if (!isFinite(delta)) throw new Error("Unsupported keyframe value"); total += delta * delta; }
        return Math.sqrt(total);
    }
    delta = Number(second[dimension]) - Number(first[dimension]);
    if (!isFinite(delta)) throw new Error("Unsupported keyframe value");
    return Math.abs(delta);
}
function aetoolkitCepCurveProperties(group, result) {
    var i, child;
    if (!group) return;
    try {
        if (group.numKeys !== undefined && group.selectedKeys !== undefined && group.keyTime) { result.push(group); return; }
    } catch (propertyError) {}
    try { for (i = 1; i <= group.numProperties; i++) { child = group.property(i); aetoolkitCepCurveProperties(child, result); } } catch (groupError) {}
}
function aetoolkitCepApplyCurvePreset(jsonText) {
    var opened = false;
    try {
        var options = AEToolkitJSON.parse(jsonText), curve = options.curve, comp = app.project.activeItem, properties = [], unique = [], skipped = [], segments = 0, changedProperties = 0, beforeSegments, exists, i, j, k, layer, selected, property, keys, firstKey, secondKey, duration, firstValue, secondValue, inEase, outEase, firstOut, secondIn, dimensions, speed, startSlope, endSlope, firstInfluence, secondInfluence, linear;
        if (!curve || curve.length !== 4) throw new Error("Choose a valid curve.");
        for (i = 0; i < 4; i++) { curve[i] = Number(curve[i]); if (!isFinite(curve[i]) || curve[i] < 0 || curve[i] > 1) throw new Error("Curve values must be between 0 and 1."); }
        if (!(comp instanceof CompItem)) throw new Error("Open a composition and select animated properties.");
        for (i = 0; i < comp.selectedLayers.length; i++) {
            layer = comp.selectedLayers[i]; selected = layer.selectedProperties || [];
            for (j = 0; j < selected.length; j++) aetoolkitCepCurveProperties(selected[j], properties);
        }
        for (i = 0; i < properties.length; i++) {
            exists = false;
            for (j = 0; j < unique.length; j++) if (unique[j] === properties[i]) { exists = true; break; }
            if (!exists) unique.push(properties[i]);
        }
        if (!unique.length) throw new Error("Select animated properties and at least two adjacent keyframes.");
        linear = curve[0] === 0 && curve[1] === 0 && curve[2] === 1 && curve[3] === 1;
        startSlope = curve[0] > 0.000001 ? curve[1] / curve[0] : (curve[2] > 0.000001 ? curve[3] / curve[2] : 1);
        endSlope = 1 - curve[2] > 0.000001 ? (1 - curve[3]) / (1 - curve[2]) : (1 - curve[0] > 0.000001 ? (1 - curve[1]) / (1 - curve[0]) : 1);
        firstInfluence = Math.max(0.1, Math.min(100, curve[0] * 100)); secondInfluence = Math.max(0.1, Math.min(100, (1 - curve[2]) * 100));
        app.beginUndoGroup("Toolbox: Apply key graph curve"); opened = true;
        for (i = 0; i < unique.length; i++) {
            property = unique[i]; beforeSegments = segments;
            try {
                keys = property.selectedKeys || [];
                if (keys.length < 2) throw new Error("Select at least two keys on " + property.name);
                for (j = 0; j < keys.length - 1; j++) {
                    firstKey = keys[j]; secondKey = keys[j + 1];
                    if (secondKey !== firstKey + 1) continue;
                    if (linear) {
                        property.setInterpolationTypeAtKey(firstKey, property.keyInInterpolationType(firstKey), KeyframeInterpolationType.LINEAR);
                        property.setInterpolationTypeAtKey(secondKey, KeyframeInterpolationType.LINEAR, property.keyOutInterpolationType(secondKey));
                    } else {
                        duration = property.keyTime(secondKey) - property.keyTime(firstKey); if (duration <= 0) continue;
                        firstValue = property.keyValue(firstKey); secondValue = property.keyValue(secondKey);
                        inEase = property.keyInTemporalEase(firstKey); outEase = property.keyOutTemporalEase(firstKey); dimensions = Math.max(inEase.length, outEase.length, 1); firstOut = [];
                        for (k = 0; k < dimensions; k++) { speed = aetoolkitCepCurveValueDelta(firstValue, secondValue, k, dimensions) / duration; firstOut.push(new KeyframeEase(speed * startSlope, firstInfluence)); }
                        property.setInterpolationTypeAtKey(firstKey, property.keyInInterpolationType(firstKey), KeyframeInterpolationType.BEZIER);
                        property.setTemporalEaseAtKey(firstKey, inEase, firstOut);
                        inEase = property.keyInTemporalEase(secondKey); outEase = property.keyOutTemporalEase(secondKey); dimensions = Math.max(inEase.length, outEase.length, 1); secondIn = [];
                        for (k = 0; k < dimensions; k++) { speed = aetoolkitCepCurveValueDelta(firstValue, secondValue, k, dimensions) / duration; secondIn.push(new KeyframeEase(speed * endSlope, secondInfluence)); }
                        property.setInterpolationTypeAtKey(secondKey, KeyframeInterpolationType.BEZIER, property.keyOutInterpolationType(secondKey));
                        property.setTemporalEaseAtKey(secondKey, secondIn, outEase);
                        try { property.setTemporalAutoBezierAtKey(firstKey, false); property.setTemporalAutoBezierAtKey(secondKey, false); } catch (autoError) {}
                        try { property.setTemporalContinuousAtKey(firstKey, false); property.setTemporalContinuousAtKey(secondKey, false); } catch (continuousError) {}
                    }
                    segments++;
                }
                if (segments > beforeSegments) changedProperties++; else skipped.push(property.name || "Property");
            } catch (propertyError) { skipped.push(property.name || "Property"); }
        }
        if (!segments) throw new Error("Select at least two adjacent keyframes on an animated property.");
        return AEToolkitJSON.stringify({ segments: segments, properties: changedProperties, skipped: skipped });
    } catch (error) { return "ERROR: " + error.toString(); }
    finally { if (opened) app.endUndoGroup(); }
}
function aetoolkitCepParentSelectedLayers() {
    try {
        var context = aetoolkitCepActiveCompLayers(2), parent = context.layers[context.layers.length - 1], i;
        app.beginUndoGroup("AE Toolkit CEP: Parent selected layers");
        try { for (i = 0; i < context.layers.length - 1; i++) context.layers[i].parent = parent; }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: context.layers.length - 1 });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepUniqueLayerName(comp, base) {
    var attempt = base, suffix = 2, i, found;
    do {
        found = false;
        for (i = 1; i <= comp.numLayers; i++) if (comp.layer(i).name === attempt) { found = true; break; }
        if (found) attempt = base + " " + suffix++;
    } while (found);
    return attempt;
}
function aetoolkitCepParentSelectedLayersToNewNull() {
    var opened = false, probe = null, parent = null;
    try {
        var context = aetoolkitCepActiveCompLayers(1), layers = [], threeD = false, center = [0, 0, 0], sampled = 0, changed = 0, skipped = [], i, layer, point;
        for (i = 0; i < context.layers.length; i++) { layers.push(context.layers[i]); if (context.layers[i].threeDLayer) threeD = true; }
        app.beginUndoGroup("AE Toolkit CEP: Parent selected layers to new null"); opened = true;
        probe = context.comp.layers.addShape();
        probe.name = "Toolbox temporary transform";
        probe.threeDLayer = true;
        probe.enabled = false;
        probe.selected = false;
        for (i = 0; i < layers.length; i++) {
            try {
                point = aetoolkitCepPlacementEval(probe, layers[i], "var p=L.hasParent?L.parent.toWorld(L.position):L.position;[p[0],p[1],p.length>2?p[2]:0]", context.comp.time);
                center[0] += point[0]; center[1] += point[1]; center[2] += point[2] || 0; sampled++;
            } catch (sampleError) {}
        }
        probe.remove(); probe = null;
        if (!sampled) { center[0] = context.comp.width / 2; center[1] = context.comp.height / 2; sampled = 1; }
        center[0] /= sampled; center[1] /= sampled; center[2] /= sampled;
        parent = context.comp.layers.addNull(context.comp.duration);
        parent.name = aetoolkitCepUniqueLayerName(context.comp, "Parent Null");
        parent.threeDLayer = threeD;
        parent.position.setValue(threeD ? center : [center[0], center[1]]);
        for (i = 0; i < layers.length; i++) {
            layer = layers[i];
            try {
                if (layer.locked) throw new Error("locked");
                layer.parent = parent;
                layer.selected = false;
                changed++;
            } catch (layerError) { skipped.push(layer.name); }
        }
        if (!changed) { parent.remove(); parent = null; throw new Error("No selected layers could be parented. Unlock the layers and try again."); }
        parent.selected = true;
        return AEToolkitJSON.stringify({ changed: changed, name: parent.name, skipped: skipped });
    } catch (error) { return "ERROR: " + error.toString(); }
    finally { if (probe) probe.remove(); if (opened) app.endUndoGroup(); }
}
function aetoolkitCepAnimationValueCopy(value) {
    var copy = value, i;
    if (value && value.length !== undefined) { copy = []; for (i = 0; i < value.length; i++) copy.push(value[i]); }
    return copy;
}
function aetoolkitCepAnimationKeyed(property) {
    var i, follower, count;
    if (!property) return false;
    if (property.dimensionsSeparated) {
        count = property.value && property.value.length ? property.value.length : 2;
        for (i = 0; i < count; i++) { follower = property.getSeparationFollower(i); if (follower && follower.numKeys) return true; }
        return false;
    }
    return !!property.numKeys;
}
function aetoolkitCepAnimationCopyKeys(source, target) {
    var i, index, value, inEase, outEase;
    if (!source || !target || !source.numKeys) return false;
    for (i = 1; i <= source.numKeys; i++) {
        value = aetoolkitCepAnimationValueCopy(source.keyValue(i));
        target.setValueAtTime(source.keyTime(i), value);
        index = target.nearestKeyIndex ? target.nearestKeyIndex(source.keyTime(i)) : target.numKeys;
        try { target.setInterpolationTypeAtKey(index, source.keyInInterpolationType(i), source.keyOutInterpolationType(i)); } catch (interpolationError) {}
        try { inEase = source.keyInTemporalEase(i); outEase = source.keyOutTemporalEase(i); target.setTemporalEaseAtKey(index, inEase, outEase); } catch (easeError) {}
        try { target.setTemporalAutoBezierAtKey(index, source.keyTemporalAutoBezier(i)); } catch (autoError) {}
        try { target.setTemporalContinuousAtKey(index, source.keyTemporalContinuous(i)); } catch (continuousError) {}
    }
    return true;
}
function aetoolkitCepAnimationMoveProperty(source, target, neutral, dimensionCount) {
    var sourceParts, targetParts, i, count, moved = false, value;
    if (!source || !target) return false;
    if (source.expressionEnabled) throw new Error("Expression-driven transform");
    if (source.dimensionsSeparated) {
        try { target.dimensionsSeparated = true; } catch (separationError) {}
        count = dimensionCount || 2; sourceParts = []; targetParts = [];
        for (i = 0; i < count; i++) { sourceParts[i] = source.getSeparationFollower(i); targetParts[i] = target.getSeparationFollower(i); }
        for (i = 0; i < count; i++) if (aetoolkitCepAnimationKeyed(sourceParts[i])) {
            if (!aetoolkitCepAnimationCopyKeys(sourceParts[i], targetParts[i])) throw new Error("Could not copy separated transform keys");
            while (sourceParts[i].numKeys) sourceParts[i].removeKey(sourceParts[i].numKeys);
            sourceParts[i].setValue(neutral[i] || 0); moved = true;
        }
        return moved;
    }
    if (!aetoolkitCepAnimationKeyed(source)) return false;
    if (!aetoolkitCepAnimationCopyKeys(source, target)) throw new Error("Could not copy transform keys");
    while (source.numKeys) source.removeKey(source.numKeys);
    value = neutral && neutral.length !== undefined ? aetoolkitCepAnimationValueCopy(neutral) : neutral;
    source.setValue(value);
    return true;
}
function aetoolkitCepTransformAnimationProperties(threeD) {
    return [
        {name:"ADBE Position", neutral:threeD ? [0, 0, 0] : [0, 0], separated:true},
        {name:"ADBE Scale", neutral:threeD ? [100, 100, 100] : [100, 100]},
        {name:"ADBE Orientation", neutral:[0, 0, 0]},
        {name:"ADBE Rotate X", neutral:0},
        {name:"ADBE Rotate Y", neutral:0},
        {name:"ADBE Rotate Z", neutral:0}
    ];
}
function aetoolkitCepMoveAnimationKeysToParentNull() {
    var opened = false, context, i, j, layer, parent, oldParent, properties, moved, changed = 0, skipped = [], threeD, transform, parentTransform, property, target, neutral, dimensionCount;
    try {
        context = aetoolkitCepActiveCompLayers(1);
        app.beginUndoGroup("AE Toolkit CEP: Move animation keys to parent null"); opened = true;
        for (i = 0; i < context.layers.length; i++) {
            layer = context.layers[i]; parent = null; moved = 0;
            try {
                if (layer.locked) throw new Error("locked");
                oldParent = layer.parent;
                threeD = !!layer.threeDLayer; dimensionCount = threeD ? 3 : 2;
                transform = layer.property("ADBE Transform Group");
                if (!transform) throw new Error("no transform group");
                properties = aetoolkitCepTransformAnimationProperties(threeD);
                for (j = 0; j < properties.length; j++) {
                    property = transform.property(properties[j].name);
                    if (property && aetoolkitCepAnimationKeyed(property)) moved++;
                }
                if (!moved) throw new Error("no transform keyframes");
                parent = context.comp.layers.addNull(context.comp.duration);
                parent.name = aetoolkitCepUniqueLayerName(context.comp, "Animation Null");
                parent.threeDLayer = threeD;
                parent.startTime = layer.startTime; parent.inPoint = layer.inPoint; parent.outPoint = layer.outPoint;
                parent.moveBefore(layer);
                if (oldParent) parent.parent = oldParent;
                parentTransform = parent.property("ADBE Transform Group");
                parentTransform.property("ADBE Position").setValue(threeD ? [0, 0, 0] : [0, 0]);
                layer.parent = parent;
                for (j = 0; j < properties.length; j++) {
                    property = transform.property(properties[j].name); target = parentTransform.property(properties[j].name);
                    if (!property || !target || !aetoolkitCepAnimationKeyed(property)) continue;
                    neutral = properties[j].neutral;
                    if (aetoolkitCepAnimationMoveProperty(property, target, neutral, properties[j].separated ? dimensionCount : 0)) moved++;
                }
                layer.selected = false; parent.selected = true; changed++;
            } catch (layerError) {
                if (parent) try { parent.remove(); } catch (removeError) {}
                skipped.push(layer.name + ": " + (layerError.message || layerError.toString()));
            }
        }
        if (!changed) throw new Error("No selected layers had movable transform keyframes.");
        return AEToolkitJSON.stringify({changed:changed, skipped:skipped});
    } catch (error) { return "ERROR: " + error.toString(); }
    finally { if (opened) app.endUndoGroup(); }
}
function aetoolkitCepUnparentSelectedLayers() {
    try {
        var context = aetoolkitCepActiveCompLayers(1), i;
        app.beginUndoGroup("AE Toolkit CEP: Unparent selected layers");
        try { for (i = 0; i < context.layers.length; i++) context.layers[i].parent = null; }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: context.layers.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepToggleSelectedGuideLayers() {
    try {
        var context = aetoolkitCepActiveCompLayers(1), changed = 0, guides = 0, normal = 0, skipped = [], i, layer;
        app.beginUndoGroup("AE Toolkit CEP: Toggle guide layers");
        try {
            for (i = 0; i < context.layers.length; i++) {
                layer = context.layers[i];
                try {
                    layer.guideLayer = !layer.guideLayer;
                    if (layer.guideLayer) guides++; else normal++;
                    changed++;
                } catch (layerError) { skipped.push(layer.name); }
            }
        }
        finally { app.endUndoGroup(); }
        if (!changed) throw new Error("The selected layers cannot be toggled as guide layers.");
        return AEToolkitJSON.stringify({ changed: changed, guides: guides, normal: normal, skipped: skipped });
    } catch (error) { return "ERROR: " + error.toString(); }
}
// Kept for compatibility with older panels that still call the previous host method.
function aetoolkitCepMarkSelectedGuideLayers() { return aetoolkitCepToggleSelectedGuideLayers(); }
function aetoolkitCepReplaceSelectedText(text) {
    try {
        var context = aetoolkitCepActiveCompLayers(1), replacement = new TextDocument(String(text || " ")), changed = 0, i, property;
        app.beginUndoGroup("AE Toolkit CEP: Replace text");
        try {
            for (i = 0; i < context.layers.length; i++) {
                try {
                    property = context.layers[i].property("ADBE Text Properties").property("ADBE Text Document");
                    if (property.numKeys > 0) property.setValueAtTime(context.comp.time, replacement); else property.setValue(replacement);
                    changed++;
                } catch (notTextError) {}
            }
        } finally { app.endUndoGroup(); }
        if (!changed) throw new Error("Select one or more text layers.");
        return AEToolkitJSON.stringify({ changed: changed });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepLayerMatchesType(layer, type) {
    var source;
    try { source = layer.source; } catch (sourceError) { source = null; }
    if (type === "null") return !!layer.nullLayer;
    if (type === "solid") { try { return !layer.nullLayer && source && source.mainSource instanceof SolidSource; } catch (solidError) { return false; } }
    if (type === "shape") return layer.matchName === "ADBE Vector Layer";
    if (type === "camera") return layer.matchName === "ADBE Camera Layer";
    if (type === "light") return layer.matchName === "ADBE Light Layer";
    if (type === "comp") return source instanceof CompItem;
    if (type === "footage") { try { return !layer.nullLayer && source instanceof FootageItem && !(source.mainSource instanceof SolidSource); } catch (footageError) { return false; } }
    if (type === "text") { try { return !!layer.property("ADBE Text Properties"); } catch (textError) { return false; } }
    return false;
}
function aetoolkitCepSelectLayersByType(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), allowed = { "null": true, solid: true, shape: true, comp: true, footage: true, text: true, camera: true, light: true }, context = aetoolkitCepActiveCompLayers(0), comp = context.comp, mode = options.mode, changed = 0, i, layer, matches;
        if (!allowed[options.type]) throw new Error("Choose a layer type.");
        if (mode !== "only" && mode !== "add" && mode !== "subtract") throw new Error("Choose a selection mode.");
        for (i = 1; i <= comp.numLayers; i++) {
            layer = comp.layer(i); matches = aetoolkitCepLayerMatchesType(layer, options.type);
            if (mode === "only") layer.selected = matches;
            else if (matches && mode === "add") layer.selected = true;
            else if (matches && mode === "subtract") layer.selected = false;
            if (matches) changed++;
        }
        return AEToolkitJSON.stringify({ changed: changed });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepReverseSelectedLayerOrder() {
    try {
        var context = aetoolkitCepActiveCompLayers(1), layers = [], i;
        for (i = 0; i < context.layers.length; i++) layers.push(context.layers[i]);
        layers.sort(function (first, second) { return first.index - second.index; });
        app.beginUndoGroup("AE Toolkit CEP: Reverse layer order");
        try { for (i = 0; i < layers.length; i++) layers[i].moveToBeginning(); }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: layers.length });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepTransformProperty(layer, matchName) {
    var transform = layer.property("ADBE Transform Group"), property = transform && transform.property(matchName);
    if (!property) throw new Error("Layer does not support " + matchName + ".");
    return property;
}
function aetoolkitCepSetCurrentPropertyValue(property, value, time) {
    if (property.numKeys > 0 || property.isTimeVarying) property.setValueAtTime(time, value); else property.setValue(value);
}
function aetoolkitCepSnapSelectedLayers() {
    try {
        var context = aetoolkitCepActiveCompLayers(2), source = aetoolkitCepTransformProperty(context.layers[context.layers.length - 1], "ADBE Position").value, i, property;
        app.beginUndoGroup("AE Toolkit CEP: Snap selected layers");
        try { for (i = 0; i < context.layers.length - 1; i++) { property = aetoolkitCepTransformProperty(context.layers[i], "ADBE Position"); aetoolkitCepSetCurrentPropertyValue(property, source, context.comp.time); } }
        finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: context.layers.length - 1 });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepTransferTransform(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText), context = aetoolkitCepActiveCompLayers(2), source = context.layers[context.layers.length - 1], properties = [], i, target, propertyIndex, sourceProperty, targetProperty;
        if (options.position) properties.push("ADBE Position");
        if (options.scale) properties.push("ADBE Scale");
        if (options.rotation) properties.push("ADBE Rotate Z");
        if (!properties.length) throw new Error("Choose one or more transform properties.");
        app.beginUndoGroup("AE Toolkit CEP: Transfer transform");
        try {
            for (i = 0; i < context.layers.length - 1; i++) {
                target = context.layers[i];
                for (propertyIndex = 0; propertyIndex < properties.length; propertyIndex++) {
                    sourceProperty = aetoolkitCepTransformProperty(source, properties[propertyIndex]);
                    targetProperty = aetoolkitCepTransformProperty(target, properties[propertyIndex]);
                    aetoolkitCepSetCurrentPropertyValue(targetProperty, sourceProperty.value, context.comp.time);
                }
            }
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ changed: context.layers.length - 1 });
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepCreateNoSlateComp(value) {
    try {
        var frames = aetoolkitCepNumber(value, "Slate frames", 1, 9999, true), selected = app.project.selection, footage, trimTime, duration, comp, layer;
        if (selected.length !== 1 || !(selected[0] instanceof FootageItem)) throw new Error("Select exactly one footage item in the Project panel.");
        footage = selected[0];
        if (!(footage.frameRate > 0) || !(footage.duration > 0)) throw new Error("The selected footage needs a valid frame rate and duration.");
        trimTime = frames / footage.frameRate;
        duration = footage.duration - trimTime;
        if (duration < 1 / footage.frameRate) throw new Error("The selected footage is shorter than the slate trim.");
        app.beginUndoGroup("AE Toolkit CEP: Create no-slate comp");
        try {
            comp = app.project.items.addComp(aetoolkitCepSafeName(footage.name) + "_NoSlate", footage.width, footage.height, footage.pixelAspect, duration, footage.frameRate);
            comp.label = 14;
            layer = comp.layers.add(footage);
            layer.startTime = -trimTime;
        } finally { app.endUndoGroup(); }
        return AEToolkitJSON.stringify({ id: comp.id, name: comp.name });
    } catch (error) { return "ERROR: " + error.toString(); }
}

// Native checker packages. Capture exports XML from a clean saved project and restores its file path; never closes or reduces it.
function aetoolkitCepCheckerLibraryRoot(path) {
    if (path && !aetoolkitCepIsAbsolutePath(path)) throw new Error("Choose an absolute library folder.");
    if (path) { var chosen = new Folder(path); if (!chosen.exists) throw new Error("Template library is unavailable. Reconnect the shared drive or choose another folder."); return chosen; }
    return aetoolkitCepEnsureFolder(aetoolkitCepDataFolder().fsName + "/template-library");
}
function aetoolkitCepChooseCheckerLibrary() {
    var folder = Folder.selectDialog("Choose shared template library");
    return folder ? folder.fsName : "";
}
function aetoolkitCepReadCheckerManifest(folder) {
    var file = new File(folder.fsName + "/template.json"), text, data;
    if (!file.exists || !file.open("r")) throw new Error("Cannot read template metadata.");
    text = file.read(); file.close(); data = AEToolkitJSON.parse(text);
    if ((data.version !== 1 && data.version !== 2) || !data.templates || !(data.templates instanceof Array)) throw new Error("Unsupported checker template package.");
    return data;
}
function aetoolkitCepCheckerFile(folder, relative) {
    if (!relative || /(^|[\\\/])\.\.([\\\/]|$)/.test(relative) || aetoolkitCepIsAbsolutePath(relative)) throw new Error("Invalid template asset path.");
    return new File(folder.fsName + "/" + relative);
}
function aetoolkitCepListCheckerTemplates(jsonText) {
    try {
        var options = AEToolkitJSON.parse(jsonText || "{}"), root = aetoolkitCepCheckerLibraryRoot(options.libraryRoot), folders = root.getFiles(), records = [], notices = [], i, j, data, entry;
        for (i = 0; i < folders.length; i++) if (folders[i] instanceof Folder && new File(folders[i].fsName + "/template.json").exists) {
            try {
                data = aetoolkitCepReadCheckerManifest(folders[i]);
                for (j = 0; j < data.templates.length; j++) { entry = data.templates[j]; records.push({id: "custom-" + folders[i].name + "-" + j, kind: "custom-checker", client:entry.client || "Default", name: entry.name, width: entry.width, height: entry.height, packageId: folders[i].name, templateIndex: j, assets: {}}); }
            } catch (error) { notices.push(folders[i].name + ": " + error.toString()); }
        }
        return AEToolkitJSON.stringify({root:root.fsName, presets:records, notices:notices});
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepCompPath(item, stop) {
    var parts = [item.name], parent = item.parentFolder;
    while (parent && parent !== app.project.rootFolder && parent !== stop) { parts.unshift(parent.name); parent = parent.parentFolder; }
    return parts;
}
function aetoolkitCepCheckerWalk(comp, callback, visited) {
    visited = visited || {};
    if (visited[comp.id]) return;
    visited[comp.id] = true;
    for (var i = 1; i <= comp.numLayers; i++) {
        var layer = comp.layer(i);
        callback(layer, comp);
        if (layer.source instanceof CompItem && layer.name !== "REPLACE THIS LAYER WITH GRAPHIC COMP") aetoolkitCepCheckerWalk(layer.source, callback, visited);
    }
}
function aetoolkitCepValidateChecker(comp) {
    var slots = 0, labels = 0;
    aetoolkitCepCheckerWalk(comp, function (layer) {
        if (layer.name === "REPLACE THIS LAYER WITH GRAPHIC COMP" && layer.source instanceof CompItem) slots++;
        if (layer.name === "XXXX" && layer.property("ADBE Text Properties")) { if (layer.property("ADBE Text Properties").property("ADBE Text Document").expressionEnabled) throw new Error('Disable the expression on the "XXXX" text before capturing.'); labels++; }
    });
    if (!slots) throw new Error(comp.name + ': needs a precomp layer named "REPLACE THIS LAYER WITH GRAPHIC COMP".');
    if (!labels) throw new Error(comp.name + ': needs a text layer named "XXXX".');
}
function aetoolkitCepCaptureCheckerTemplates(jsonText) {
    var packageFolder = null, completed = false;
    try {
        var options = AEToolkitJSON.parse(jsonText || "{}"), comps = aetoolkitCepSelectedComps(), root, token, projectFile = app.project.file, templates = [], media = [], seen = {}, i, j, item, file, relative, folder, files, f;
        if (!projectFile || !projectFile.exists || app.project.dirty) throw new Error("Save the project, then use selected comps again.");
        if (!/\.aepx?$/i.test(projectFile.name)) throw new Error("Save the checker project as .aep or .aepx before capturing.");
        if (projectFile.readonly) throw new Error("The saved checker project must be writable before capture.");
        for (i = 0; i < comps.length; i++) {
            aetoolkitCepValidateChecker(comps[i]);
            var path = aetoolkitCepCompPath(comps[i]);
            for (j = 1; j <= app.project.numItems; j++) { item = app.project.item(j); if (item !== comps[i] && item instanceof CompItem && AEToolkitJSON.stringify(aetoolkitCepCompPath(item)) === AEToolkitJSON.stringify(path)) throw new Error("Give same-folder compositions unique names before capturing."); }
            templates.push({name:comps[i].name, client:String(options.client || "Default"), width:comps[i].width, height:comps[i].height, path:path});
        }
        // Only export dedicated template projects; never publish unrelated work into a shared library.
        var dependencies = {};
        function visitDependency(comp) {
            if (dependencies[comp.id]) return;
            dependencies[comp.id] = true;
            for (var n = 1; n <= comp.numLayers; n++) { var src = comp.layer(n).source; if (!src) continue; if (src instanceof CompItem) visitDependency(src); else dependencies[src.id] = true; }
        }
        for (i = 0; i < comps.length; i++) visitDependency(comps[i]);
        for (i = 1; i <= app.project.numItems; i++) { item = app.project.item(i); if (!(item instanceof FolderItem) && !dependencies[item.id]) throw new Error("Use a dedicated checker project with only the selected templates and their dependencies. Unrelated item: " + item.name); }
        root = aetoolkitCepCheckerLibraryRoot(options.libraryRoot);
        token = "checkers-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000000);
        packageFolder = aetoolkitCepEnsureFolder(root.fsName + "/" + token);
        // Native XML retains layer import descriptors; only fileReference paths are rewritten on use.
        var snapshot = new File(packageFolder.fsName + "/project.aepx");
        if (/\.aepx$/i.test(projectFile.name)) { if (!projectFile.copy(snapshot.fsName)) throw new Error("Cannot copy template project."); }
        else {
            try { app.project.save(snapshot); }
            finally {
                if (app.project.file && app.project.file.fsName !== projectFile.fsName) {
                    try { app.project.save(projectFile); }
                    catch (restoreError) { throw new Error("XML export succeeded, but the original project path could not be restored. The original file remains at " + projectFile.fsName + ". Current project: " + snapshot.fsName); }
                }
            }
        }
        if (!snapshot.exists) throw new Error("After Effects did not export the template project.");
        // Copy complete media directories to preserve image sequences and layered import source files.
        for (i = 1; i <= app.project.numItems; i++) {
            item = app.project.item(i);
            if (!(item instanceof FootageItem)) continue;
            var sources = [];
            if (item.file) sources.push(item.file);
            try { if (item.proxySource && item.proxySource.file) sources.push(item.proxySource.file); } catch (ignoreProxy) {}
            for (j = 0; j < sources.length; j++) {
                file = sources[j];
                if (!file.exists) throw new Error("Missing media: " + file.fsName);
                if (seen[file.fsName]) continue;
                relative = "media/" + media.length + "/" + file.name;
                folder = aetoolkitCepEnsureFolder(packageFolder.fsName + "/media/" + media.length);
                if (aetoolkitCepLikelyImageSequence(item)) {
                    var sequenceMatch = file.name.match(/^(.*?)([0-9]+)(\.[^.]+)$/);
                    if (!sequenceMatch) throw new Error("Collect this image sequence in After Effects first: " + file.name);
                    files = file.parent.getFiles();
                    for (f = 0; f < files.length; f++) if (files[f] instanceof File) {
                        var match = files[f].name.match(/^(.*?)([0-9]+)(\.[^.]+)$/);
                        if (match && match[1] === sequenceMatch[1] && match[3] === sequenceMatch[3] && !files[f].copy(folder.fsName + "/" + files[f].name)) throw new Error("Cannot collect image sequence.");
                    }
                } else if (!file.copy(folder.fsName + "/" + file.name)) throw new Error("Cannot copy media: " + file.fsName);
                seen[file.fsName] = true;
                media.push({original:file.fsName, relative:relative, sequence:aetoolkitCepLikelyImageSequence(item)});
            }
        }
        var manifest = {version:2, project:"project.aepx", templates:templates, media:media};
        var output = new File(packageFolder.fsName + "/template.json"); output.encoding = "UTF-8";
        if (!output.open("w")) throw new Error("Cannot write template metadata.");
        var written = output.write(AEToolkitJSON.stringify(manifest)); output.close();
        if (!written) throw new Error("Cannot finish template metadata.");
        completed = true;
        return AEToolkitJSON.stringify({captured:templates.length, packageId:token, root:root.fsName});
    } catch (error) { return "ERROR: " + error.toString(); }
    finally {
        // Incomplete folders have no catalog manifest and never appear as usable presets.
        if (!completed && packageFolder) { var partial = new File(packageFolder.fsName + "/template.json"); if (partial.exists) partial.remove(); }
    }
}
function aetoolkitCepXmlEscape(value) {
    return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function aetoolkitCepXmlDecode(value) {
    return String(value).replace(/&#x([0-9a-f]+);/ig, function (_, code) { return String.fromCharCode(parseInt(code, 16)); }).replace(/&#([0-9]+);/g, function (_, code) { return String.fromCharCode(parseInt(code, 10)); }).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
function aetoolkitCepCheckerPathKey(path) { return String(path).replace(/\\/g, "/"); }
function aetoolkitCepResolveCheckerXml(xml, media, folder, platform) {
    var paths = {}, i;
    for (i = 0; i < media.length; i++) paths[aetoolkitCepCheckerPathKey(media[i].original)] = aetoolkitCepCheckerFile(folder, media[i].relative).fsName;
    if (xml.indexOf("<AfterEffectsProject") === -1) throw new Error("Template is not native After Effects XML.");
    return xml.replace(/<fileReference\b[^>]*\/>/g, function (tag) {
        var match = /\bfullpath="([^"]*)"/.exec(tag), original, mapped;
        if (!match || /target_is_folder="1"/.test(tag)) return tag;
        original = aetoolkitCepCheckerPathKey(aetoolkitCepXmlDecode(match[1])); mapped = paths[original];
        if (!mapped) throw new Error("Uncollected template media: " + original);
        tag = tag.replace(/\bfullpath="[^"]*"/, 'fullpath="' + aetoolkitCepXmlEscape(mapped) + '"');
        tag = tag.replace(/\s+(platform|ascendcount_base|ascendcount_target|server_name|server_volume_name)="[^"]*"/g, "");
        return tag.replace(/\/>$/, ' platform="' + platform + '" ascendcount_base="0" ascendcount_target="0" server_name="" server_volume_name=""/>');
    });
}
function aetoolkitCepPrepareCheckerProject(folder, data) {
    var source = aetoolkitCepCheckerFile(folder, data.project);
    if (data.version !== 2) return source;
    source.encoding = "UTF-8";
    if (!source.open("r")) throw new Error("Cannot read template XML.");
    var xml = source.read(); source.close();
    xml = aetoolkitCepResolveCheckerXml(xml, data.media, folder, Folder.fs === "Windows" ? "Win" : "MacPOSIX");
    var tempFolder = aetoolkitCepEnsureFolder(Folder.temp.fsName + "/Toolbox2-checkers");
    var file = new File(tempFolder.fsName + "/checker-" + new Date().getTime() + "-" + Math.floor(Math.random()*1000000) + ".aepx"); file.encoding = "UTF-8";
    if (!file.open("w")) throw new Error("Cannot prepare local checker project.");
    var written = file.write(xml); file.close();
    if (!written) { file.remove(); throw new Error("Cannot write local checker project."); }
    return file;
}
function aetoolkitCepCreateCustomCheckers(jsonText) {
    var before = {}, started = false, preparedProject = null, preparedTemporary = false;
    try {
        var options = AEToolkitJSON.parse(jsonText), root = aetoolkitCepCheckerLibraryRoot(options.libraryRoot), folder, data, template, sourceComps = aetoolkitCepSelectedComps(), job = String(options.jobCode || "").replace(/^\s+|\s+$/g, ""), i, j, item, imported, checker, matches, file, map = {}, media;
        if (!job) throw new Error("Enter a Job code before creating custom checkers.");
        if (!/^checkers-[a-z0-9-]+$/i.test(options.packageId || "")) throw new Error("Invalid checker package.");
        folder = new Folder(root.fsName + "/" + options.packageId); data = aetoolkitCepReadCheckerManifest(folder); template = data.templates[options.templateIndex];
        if (!template) throw new Error("This checker template is unavailable. Refresh the library.");
        file = aetoolkitCepCheckerFile(folder, data.project);
        if (!file.exists) throw new Error("Template project is missing.");
        for (i = 0; i < data.media.length; i++) { media = data.media[i]; var target = aetoolkitCepCheckerFile(folder, media.relative); if (!target.exists) throw new Error("Template media is missing: " + target.fsName); map[media.original] = {file:target,sequence:media.sequence}; }
        for (i = 1; i <= app.project.numItems; i++) before[app.project.item(i).id] = true;
        preparedProject = aetoolkitCepPrepareCheckerProject(folder, data); preparedTemporary = data.version === 2;
        app.beginUndoGroup("Toolbox 2: Custom checkers"); started = true;
        for (i = 0; i < sourceComps.length; i++) {
            var existing = {}; for (j = 1; j <= app.project.numItems; j++) existing[app.project.item(j).id] = true;
            imported = app.project.importFile(new ImportOptions(preparedProject)); matches = [];
            for (j = 1; j <= app.project.numItems; j++) {
                item = app.project.item(j); if (existing[item.id]) continue;
                if (item instanceof CompItem && AEToolkitJSON.stringify(aetoolkitCepCompPath(item, imported)) === AEToolkitJSON.stringify(template.path)) matches.push(item);
                // Native layered sources require their original or natively collected paths; do not flatten them by replacement.
                if (data.version !== 2 && item instanceof FootageItem && item.file && map[item.file.fsName]) {
                    var mapped = map[item.file.fsName];
                    if (/\.(psd|psb|ai)$/i.test(item.file.name)) {
                        if (!item.file.exists) throw new Error("Layered template media needs its original shared location or an After Effects Collect Files project: " + item.file.name);
                    } else if (mapped.sequence) item.replaceWithSequence(mapped.file, false); else item.replace(mapped.file);
                }
            }
            if (matches.length !== 1) throw new Error("Cannot uniquely locate the template composition in its saved project.");
            checker = matches[0]; aetoolkitCepValidateChecker(checker);
            (function(graphic){ aetoolkitCepCheckerWalk(checker, function(layer) {
                if (layer.name === "REPLACE THIS LAYER WITH GRAPHIC COMP") { var locked = layer.locked; layer.locked = false; layer.replaceSource(graphic, false); layer.locked = locked; }
                if (layer.name === "XXXX" && layer.property("ADBE Text Properties")) {
                    var text = layer.property("ADBE Text Properties").property("ADBE Text Document"), doc, k;
                    if (text.expressionEnabled) throw new Error('Disable the expression on the "XXXX" text before capturing.');
                    var wasLocked = layer.locked; layer.locked = false;
                    if (text.numKeys) for (k = 1; k <= text.numKeys; k++) { doc = text.keyValue(k); doc.text = job; text.setValueAtKey(k, doc); }
                    else { doc = text.value; doc.text = job; text.setValue(doc); }
                    layer.locked = wasLocked;
                }
            }); })(sourceComps[i]);
            checker.name = "CHK_" + sourceComps[i].name; imported.name = checker.name + " template";
        }
        return AEToolkitJSON.stringify({created:sourceComps.length});
    } catch (error) {
        if (started) for (var n = app.project.numItems; n >= 1; n--) { try { var added = app.project.item(n); if (!before[added.id]) added.remove(); } catch (cleanupError) {} }
        return "ERROR: " + error.toString();
    } finally { if (started) app.endUndoGroup(); if (preparedTemporary && preparedProject) preparedProject.remove(); }
}

// AOM loading is provided by AE's native Output Module Templates dialog.
// Only AE's installed template list is authoritative; do not parse binary AOM data.
function aetoolkitCepChooseAom() {
    try {
        var file = File.openDialog("Choose an AOM file to load in Edit > Templates > Output Module", "*.aom", false);
        if (!file) return "";
        if (!/\.aom$/i.test(file.name) || !file.exists) throw new Error("Choose an existing .aom file.");
        return file.fsName;
    } catch (error) { return "ERROR: " + error.toString(); }
}
function aetoolkitCepOutputTemplates() {
    var temporaryComp = null, temporaryItem = null;
    try {
        if (!app.project) throw new Error("Open a project first.");
        var queue = app.project.renderQueue, module, names = [], i;
        if (queue.rendering) throw new Error("Wait for the current render to finish.");
        if (queue.numItems) module = queue.item(1).outputModule(1);
        else {
            temporaryComp = app.project.items.addComp("Toolbox preset lookup", 4, 4, 1, 1, 24);
            temporaryItem = queue.items.add(temporaryComp);
            module = temporaryItem.outputModule(1);
        }
        var templates = module.templates;
        for (i = 0; i < templates.length; i++) if (String(templates[i]).indexOf("_HIDDEN") !== 0) names.push(String(templates[i]));
        return AEToolkitJSON.stringify(names);
    } catch (error) { return "ERROR: " + error.toString(); }
    finally {
        if (temporaryItem) temporaryItem.remove();
        if (temporaryComp) temporaryComp.remove();
    }
}
function aetoolkitCepOutputSuffix(module) {
    // A newly queued module can have no File until a destination is assigned.
    var name = module.file && module.file.name, settings, info, match;
    if (!name && module.getSettings) {
        settings = module.getSettings(GetSettingsFormat.STRING);
        info = settings["Output File Info"] || {};
        name = info["File Name"];
    }
    if (name) { try { name = decodeURI(String(name)); } catch (decodeError) {} }
    match = name && /((?:_?\[[#0]+\])?\.[A-Za-z0-9]+)$/.exec(name);
    if (!match) throw new Error("After Effects did not provide an output filename for this preset.");
    return match[1];
}
function aetoolkitCepAssignOutputFile(queueItem, destination, basename) {
    var module = queueItem.outputModule(1), suffix, settings, info, frameToken, template;
    try { suffix = aetoolkitCepOutputSuffix(module); } catch (suffixError) { suffix = ""; }
    if (suffix) {
        // Reset inherited location-template subfolders even when AE already
        // supplies a filename (for example a comp-named folder from a preset).
        module.setSettings({ "Output File Info": {
            "Base Path": destination,
            "Subfolder Path": "",
            "File Template": basename + suffix,
            "File Name": basename + suffix
        } });
        module = queueItem.outputModule(1);
        module.file = new File(destination + "/" + basename + suffix);
        return;
    }
    // Let AE resolve its format-specific extension instead of guessing from a
    // user-editable preset name. Preserve the preset's sequence frame token.
    settings = module.getSettings(GetSettingsFormat.STRING);
    info = settings["Output File Info"] || {};
    template = String(info["File Template"] || info["File Name"] || "");
    frameToken = /_?\[[#0]+\]/.exec(template);
    module.setSettings({ "Output File Info": {
        "Base Path": destination,
        "Subfolder Path": "",
        "File Template": basename + (frameToken ? frameToken[0] : "") + ".[fileextension]"
    } });
    // setSettings invalidates the old OutputModule object in AE.
    module = queueItem.outputModule(1);
    suffix = aetoolkitCepOutputSuffix(module);
    module.file = new File(destination + "/" + basename + suffix);
}

function aetoolkitCepAomNames(data) {
    function number(offset) {
        if (offset + 4 > data.length) throw new Error("Truncated AOM file.");
        return data.charCodeAt(offset) * 16777216 + data.charCodeAt(offset + 1) * 65536 + data.charCodeAt(offset + 2) * 256 + data.charCodeAt(offset + 3);
    }
    function decode(value) {
        var encoded = "", i, hex;
        for (i = 0; i < value.length; i++) { hex = value.charCodeAt(i).toString(16); encoded += "%" + (hex.length < 2 ? "0" : "") + hex; }
        return decodeURIComponent(encoded).replace(/\x00+$/, "");
    }
    if (data.substr(0, 4) !== "RIFX" || data.substr(8, 4) !== "LPom" || number(4) + 8 !== data.length) throw new Error("Unsupported or damaged AOM file.");
    var names = [], found = false;
    function chunks(start, end, records) {
        var p = start, size, next, tag, utfCount = -1, recordCount = 0;
        while (p < end) {
            if (p + 8 > end) throw new Error("Truncated AOM chunk.");
            tag = data.substr(p, 4); size = number(p + 4); next = p + 8 + size;
            if (next + size % 2 > end) throw new Error("Invalid AOM chunk size.");
            if (!records && tag === "LIST" && size >= 4 && data.substr(p + 8, 4) === "LOm ") { found = true; chunks(p + 12, next, true); }
            if (records && tag === "Roou") { if (recordCount && utfCount !== 3) throw new Error("Unsupported AOM preset layout."); utfCount = 0; recordCount++; }
            if (records && tag === "Utf8" && utfCount >= 0) {
                utfCount++;
                if (utfCount === 2) { var name = decode(data.substr(p + 8, size)); if (name && name.indexOf("_HIDDEN") !== 0) names.push(name); }
            }
            p = next + size % 2;
        }
        if (records && (!recordCount || utfCount !== 3)) throw new Error("Unsupported AOM preset layout.");
    }
    chunks(12, data.length, false);
    if (!found || !names.length) throw new Error("No readable output presets in this AOM file.");
    return names;
}
function aetoolkitCepReadAom(path) {
    var file = new File(path), opened = false;
    try {
        if (!file.exists || !/\.aom$/i.test(file.name)) throw new Error("Choose an existing .aom file.");
        if (file.length > 32 * 1024 * 1024) throw new Error("AOM file is too large to inspect.");
        file.encoding = "BINARY"; opened = file.open("r");
        if (!opened) throw new Error("Unable to read AOM file.");
        return AEToolkitJSON.stringify(aetoolkitCepAomNames(file.read()));
    } catch (error) { return "ERROR: " + error.toString(); }
    finally { if (opened) file.close(); }
}

function aetoolkitCepConformCompSolids(comp, selected) {
    var layers = [], count = 0, i, layer, source, temporary, replacement, locked, anchor, position, anchorValue, positionValue, anchorDelta, positionDelta, targetPosition, k;
    if (selected) { for (i = 0; i < selected.length; i++) layers.push(selected[i]); }
    else for (i = 1; i <= comp.numLayers; i++) layers.push(comp.layer(i));
    for (i = 0; i < layers.length; i++) {
        layer = layers[i];
        if (!(layer instanceof AVLayer) || layer.nullLayer || !layer.source || !(layer.source.mainSource instanceof SolidSource)) continue;
        source = layer.source;
        replacement = null;
        if (source.width !== comp.width || source.height !== comp.height || source.pixelAspect !== comp.pixelAspect) {
            // Create a dedicated source: shared solids in other comps must not change.
            temporary = comp.layers.addSolid(source.mainSource.color, source.name, comp.width, comp.height, comp.pixelAspect, comp.duration);
            replacement = temporary.source; temporary.remove();
        }
        locked = layer.locked;
        try {
            layer.locked = false;
            if (replacement) layer.replaceSource(replacement, false);
            count++;
            anchor = layer.property("ADBE Transform Group").property("ADBE Anchor Point");
            position = layer.property("ADBE Transform Group").property("ADBE Position");
            // Shift animated values so the new solid's anchor is centered in its source,
            // then move the layer's anchor to the center of the composition. This keeps
            // animation intact while making the current layer placement deterministic.
            if (anchor && !anchor.expressionEnabled) {
                anchorValue = anchor.value;
                anchorDelta = [comp.width / 2 - anchorValue[0], comp.height / 2 - anchorValue[1], 0];
                if (anchorValue.length > 2) anchorDelta[2] = 0;
                try { aetoolkitCepPlacementShift(anchor, anchorDelta, layer.threeDLayer ? 3 : 2); } catch (anchorError) {}
            }
            if (position && !position.expressionEnabled) {
                positionValue = position.value;
                targetPosition = layer.threeDLayer ? [comp.width / 2, comp.height / 2, positionValue.length > 2 ? positionValue[2] : 0] : [comp.width / 2, comp.height / 2];
                if (layer.parent && layer.parent.fromComp) {
                    targetPosition = layer.parent.fromComp(layer.threeDLayer ? [comp.width / 2, comp.height / 2, 0] : [comp.width / 2, comp.height / 2]);
                }
                positionDelta = [targetPosition[0] - positionValue[0], targetPosition[1] - positionValue[1], 0];
                if (positionValue.length > 2) positionDelta[2] = (targetPosition[2] || 0) - positionValue[2];
                try { aetoolkitCepPlacementShift(position, positionDelta, layer.threeDLayer ? 3 : 2); } catch (positionError) {}
            }
        } finally { layer.locked = locked; }
    }
    return count;
}

function aetoolkitCepStatePath() {
    try { return aetoolkitCepStateFile().fsName; }
    catch (error) { return "ERROR: " + error.toString(); }
}

function aetoolkitCepSourceProjectColorSpace(file) {
    // Never substitute footage/output profiles for the source project's working space.
    try {
        var current = app.project.file;
        if (current) {
            var a = current.fsName, b = file.fsName;
            if ($.os.indexOf("Win") !== -1) { a = a.toLowerCase(); b = b.toLowerCase(); }
            if (a === b) return app.project.workingSpace || "None";
        }
    } catch (error) {}
    var opened = false;
    try {
        if (!file.exists) return "Unavailable (source project missing)";
        if (file.length > 256 * 1024 * 1024) return "Unavailable (project exceeds inspection limit)";
        var xml = /\.aepx$/i.test(file.name);
        file.encoding = xml ? "UTF-8" : "BINARY";
        opened = file.open("r");
        if (!opened) return "Unavailable (cannot read source project)";
        return aetoolkitCepParseProjectColor(file.read(), xml);
    } catch (error) { return "Unavailable: " + error.message; }
    finally { if (opened) file.close(); }
}

function aetoolkitCepParseProjectColor(data, xml) {
    var mode = "", profile = "", cpid = "", payload = "", match, p, size, tag, previous = "";
    if (xml) {
        if (data.indexOf("<AfterEffectsProject") === -1) throw new Error("Not an AE XML project.");
        // Restrict inspection to project settings, before metadata and footage records.
        var boundary = data.indexOf("<ProjectXMPMetadata");
        if (boundary < 0) throw new Error("Unsupported project settings layout.");
        var header = data.substring(0, boundary);
        match = /<pcms\s+bdata="([a-fA-F0-9]+)"\s*\/>/.exec(header); mode = match ? match[1] : "";
        match = /<cpid\s+bdata="([a-fA-F0-9]+)"\s*\/>/.exec(header); cpid = match ? match[1].toLowerCase() : "";
        match = /<PwCs\s+bdata="[a-fA-F0-9]+"\s*\/>\s*<string>([\s\S]*?)<\/string>/.exec(header);
        if (match) payload = match[1].replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
    } else {
        if (data.substr(0, 4) !== "RIFX" || data.substr(8, 4) !== "Egg!") throw new Error("Unsupported AE project format.");
        function integer(at) { if (at + 4 > data.length) throw new Error("Truncated project."); return data.charCodeAt(at)*16777216 + data.charCodeAt(at+1)*65536 + data.charCodeAt(at+2)*256 + data.charCodeAt(at+3); }
        var projectEnd = integer(4) + 8;
        if (projectEnd > data.length) throw new Error("Truncated project.");
        function utf8(value) { var encoded="", i, hex; for(i=0;i<value.length;i++){hex=value.charCodeAt(i).toString(16);encoded+="%"+(hex.length<2?"0":"")+hex;}return decodeURIComponent(encoded); }
        for (p=12; p+8<=projectEnd; p+=8+size+size%2) {
            tag=data.substr(p,4);size=integer(p+4);
            if(p+8+size>projectEnd) throw new Error("Invalid project chunk.");
            if(tag==="pcms" && size===1) mode=data.charCodeAt(p+8)===1?"01":"other";
            if(tag==="cpid" && size===16) {cpid="";for(var i=0;i<16;i++){var h=data.charCodeAt(p+8+i).toString(16);cpid+=(h.length<2?"0":"")+h;}}
            if(tag==="Utf8" && previous==="PwCs") {payload=utf8(data.substr(p+8,size));break;}
            previous=tag;
        }
    }
    if(mode!=="01") throw new Error("Unsupported or OCIO project color settings.");
    if(!payload) throw new Error("Project working-space settings not found.");
    var settings=AEToolkitJSON.parse(payload);
    if(settings.baseColorProfile && settings.baseColorProfile.colorProfileName) return String(settings.baseColorProfile.colorProfileName);
    if(cpid==="ffffffffffffffffffffffffffffffff") return "None";
    throw new Error("Project working-space profile not found.");
}

// Bounds and transform evaluation are shared by both placement tools. A temporary
// shape layer evaluates AE's native transforms instead of approximating 3D matrices.
function aetoolkitCepPlacementBounds(layer, time) {
    var rect;
    if (!layer.property("ADBE Transform Group").property("ADBE Anchor Point")) return null;
    if (layer.nullLayer) return {left:0, top:0, width:100, height:100};
    rect = layer.sourceRectAtTime(time, false);
    if (!rect || !isFinite(rect.width) || !isFinite(rect.height)) throw new Error("No usable layer bounds");
    return {left:rect.left, top:rect.top, width:rect.width, height:rect.height};
}
function aetoolkitCepPlacementEval(probe, layer, expression, time) {
    var property = probe.property("ADBE Transform Group").property("ADBE Position"), value, i;
    property.expression = "var L=thisComp.layer(" + layer.index + ");\n" + expression;
    value = property.valueAtTime(time, false);
    if (property.expressionError) throw new Error(property.expressionError);
    for (i = 0; i < value.length; i++) if (!isFinite(value[i])) throw new Error("Transform cannot be resolved");
    return value;
}
function aetoolkitCepPlacementEditable(property, dimensionCount) {
    var i, count;
    if (!property) throw new Error("No position or anchor point");
    if (property.dimensionsSeparated) {
        count = dimensionCount || property.value.length;
        for (i = 0; i < count; i++) aetoolkitCepPlacementEditable(property.getSeparationFollower(i));
    } else if (property.expressionEnabled) throw new Error("Expression-driven position or anchor; left unchanged");
}
function aetoolkitCepPlacementWrite(property, value, time) {
    var i;
    if (property.dimensionsSeparated) {
        for (i = 0; i < value.length; i++) aetoolkitCepPlacementWrite(property.getSeparationFollower(i), value[i], time);
    } else if (property.numKeys) property.setValueAtTime(time, value);
    else property.setValue(value);
}
function aetoolkitCepPlacementSnapshot(property, time, dimensionCount) {
    var parts = [], values = [], i, count;
    if (property.dimensionsSeparated) {
        count = dimensionCount || property.value.length;
        for (i = 0; i < count; i++) parts.push(aetoolkitCepPlacementSnapshot(property.getSeparationFollower(i), time));
        return {parts:parts};
    }
    for (i = 1; i <= property.numKeys; i++) values.push(property.keyValue(i));
    return {keys:property.numKeys, values:values, value:property.value};
}
function aetoolkitCepPlacementRestore(property, snapshot, time) {
    var i;
    if (snapshot.parts) {
        for (i = 0; i < snapshot.parts.length; i++) aetoolkitCepPlacementRestore(property.getSeparationFollower(i), snapshot.parts[i], time);
    } else if (!snapshot.keys) property.setValue(snapshot.value);
    else for (i = 1; i <= snapshot.keys && i <= property.numKeys; i++) property.setValueAtKey(i, snapshot.values[i - 1]);
}
function aetoolkitCepPlacementShift(property, delta, dimensionCount) {
    var i, k, value, count;
    if (property.dimensionsSeparated) {
        count = dimensionCount || property.value.length;
        for (i = 0; i < count; i++) aetoolkitCepPlacementShift(property.getSeparationFollower(i), delta[i]);
        return;
    }
    for (k = property.numKeys || 0; k >= 0; k--) {
        if (k === 0 && property.numKeys) break;
        value = k ? property.keyValue(k) : property.value;
        if (typeof value === "number") value += delta;
        else for (i = 0; i < value.length; i++) value[i] += delta[i] || 0;
        if (k) property.setValueAtKey(k, value); else property.setValue(value);
    }
}
function aetoolkitCepPlacementShiftAnimated(property, probe, layer, delta, time) {
    var expression = "var v=L.toWorldVec(" + AEToolkitJSON.stringify(delta) + ");if(L.hasParent)v=L.parent.fromWorldVec(v);[v[0],v[1],v.length>2?v[2]:0]", i, k, follower, adjustment, value, count;
    if (property.dimensionsSeparated) {
        count = layer.threeDLayer ? 3 : 2;
        for (i = 0; i < count; i++) {
            follower = property.getSeparationFollower(i);
            if (follower.numKeys) {
                for (k = 1; k <= follower.numKeys; k++) { adjustment = aetoolkitCepPlacementEval(probe, layer, expression, follower.keyTime(k)); follower.setValueAtKey(k, follower.keyValue(k) + (adjustment[i] || 0)); }
            } else { adjustment = aetoolkitCepPlacementEval(probe, layer, expression, time); follower.setValue(follower.value + (adjustment[i] || 0)); }
        }
        return;
    }
    if (property.numKeys) {
        for (k = 1; k <= property.numKeys; k++) {
            adjustment = aetoolkitCepPlacementEval(probe, layer, expression, property.keyTime(k)); value = property.keyValue(k);
            if (typeof value === "number") value += adjustment[0] || 0;
            else for (i = 0; i < value.length; i++) value[i] += adjustment[i] || 0;
            property.setValueAtKey(k, value);
        }
    } else {
        adjustment = aetoolkitCepPlacementEval(probe, layer, expression, time); value = property.value.slice(0);
        for (i = 0; i < value.length; i++) value[i] += adjustment[i] || 0;
        property.setValue(value);
    }
}
function aetoolkitCepLayerPlacement(json) {
    var options, comp, selected, probe, opened = false, changed = 0, skipped = [], finalSelection = [], i, layer, transform, anchor, position, rect, oldAnchor, target, delta, value, j, copy, locked, expression, anchorSnapshot, positionSnapshot;
    try {
        options = AEToolkitJSON.parse(json);
        if ((options.action !== "anchor" && options.action !== "repeat") || (options.x !== -1 && options.x !== 0 && options.x !== 1) || (options.y !== -1 && options.y !== 0 && options.y !== 1) || !isFinite(options.gap)) throw new Error("Invalid placement options");
        comp = app.project.activeItem;
        if (!(comp instanceof CompItem) || !comp.selectedLayers.length) throw new Error("Select layers in a composition");
        selected = comp.selectedLayers;
        app.beginUndoGroup("Toolbox " + (options.action === "anchor" ? "Set anchor" : "Step and repeat")); opened = true;
        probe = comp.layers.addShape(); probe.name = "Toolbox temporary transform"; probe.threeDLayer = true; probe.enabled = false; probe.selected = false;
        for (i = 0; i < selected.length; i++) {
            layer = selected[i]; copy = null; anchorSnapshot = null; positionSnapshot = null; locked = layer.locked;
            try {
                if (locked) throw new Error("Locked layer");
                transform = layer.property("ADBE Transform Group");
                anchor = transform.property("ADBE Anchor Point"); position = transform.property("ADBE Position");
                if (options.action === "repeat" && options.x === 0 && options.y === 0) {
                    copy = layer.duplicate();
                } else {
                    aetoolkitCepPlacementEditable(position, layer.threeDLayer ? 3 : 2);
                    rect = aetoolkitCepPlacementBounds(layer, comp.time);
                    if (options.action === "repeat") {
                        if (!rect && !options.gap) throw new Error("No visual bounds; enable Offset to move this layer");
                        expression = "[0,0,0]";
                        if (rect) expression = "var r=" + AEToolkitJSON.stringify(rect) + "; var pts=[[r.left,r.top,0],[r.left+r.width,r.top,0],[r.left,r.top+r.height,0],[r.left+r.width,r.top+r.height,0]]; var lo=[1e30,1e30],hi=[-1e30,-1e30]; for(var n=0;n<4;n++){var p=L.toWorld(pts[n]);if(L.hasParent)p=L.parent.fromWorld(p);for(var a=0;a<2;a++){lo[a]=Math.min(lo[a],p[a]);hi[a]=Math.max(hi[a],p[a]);}} [hi[0]-lo[0],hi[1]-lo[1],0]";
                        value = aetoolkitCepPlacementEval(probe, layer, expression, comp.time);
                        delta = [options.x * (value[0] + Number(options.gap)), options.y * (value[1] + Number(options.gap)), 0];
                        copy = layer.duplicate(); aetoolkitCepPlacementShift(copy.property("ADBE Transform Group").property("ADBE Position"), delta, copy.threeDLayer ? 3 : 2);
                    } else {
                        if (!rect) throw new Error("This layer type has no anchor point");
                        aetoolkitCepPlacementEditable(anchor);
                        oldAnchor = anchor.value; target = oldAnchor.slice(0);
                        if (options.bounds === "comp") {
                            value = aetoolkitCepPlacementEval(probe, layer, "var p=[" + (options.x+1)*comp.width/2 + "," + (options.y+1)*comp.height/2 + "]; var q=L.threeDLayer?L.fromCompToSurface(p):L.fromComp(p);[q[0],q[1],0]", comp.time);
                            target[0] = value[0]; target[1] = value[1]; if (target.length > 2) target[2] = 0;
                        } else { target[0] = rect.left + (options.x+1)*rect.width/2; target[1] = rect.top + (options.y+1)*rect.height/2; }
                        delta = [target[0]-oldAnchor[0],target[1]-oldAnchor[1],(target[2]||0)-(oldAnchor[2]||0)];
                        anchorSnapshot = aetoolkitCepPlacementSnapshot(anchor, comp.time);
                        if (!options.absolute) positionSnapshot = aetoolkitCepPlacementSnapshot(position, comp.time, layer.threeDLayer ? 3 : 2);
                        aetoolkitCepPlacementShift(anchor, delta);
                        if (!options.absolute) aetoolkitCepPlacementShiftAnimated(position, probe, layer, delta, comp.time);
                    }
                }
                finalSelection.push(copy || layer);
                changed++;
            } catch (layerError) {
                if (copy) copy.remove();
                try {
                    if (anchorSnapshot) aetoolkitCepPlacementRestore(anchor, anchorSnapshot, comp.time);
                    if (positionSnapshot) aetoolkitCepPlacementRestore(position, positionSnapshot, comp.time);
                } catch (restoreError) { skipped.push(layer.name + ": use Undo to restore the failed edit"); }
                finalSelection.push(layer);
                skipped.push(layer.name + ": " + layerError.toString());
            }
        }
        return AEToolkitJSON.stringify({changed:changed, skipped:skipped});
    } catch (error) { return "ERROR: " + error.toString(); }
    finally {
        if (probe) probe.remove();
        if (selected) {
            for (i = 0; i < selected.length; i++) selected[i].selected = false;
            for (i = 0; i < finalSelection.length; i++) finalSelection[i].selected = true;
        }
        if (opened) app.endUndoGroup();
    }
}
