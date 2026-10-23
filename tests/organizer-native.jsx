// Checks native empty-folder removal using only temporary test items.
(function () {
    var repo = new File($.fileName).parent.parent.fsName, output = new File("/private/tmp/toolbox-organizer-native-results.json"), report = {passed:false,checks:[]}, fixture, comp, undo = false, selected = [], i;
    function check(condition, message) { if (!condition) throw new Error(message); report.checks.push(message); }
    for (i = 1; i <= app.project.numItems; i++) if (app.project.item(i).selected) selected.push(app.project.item(i));
    try {
        $.evalFile(new File(repo + "/host/host.jsx"));
        app.beginUndoGroup("Toolbox empty-folder QA"); undo = true;
        fixture = app.project.items.addFolder("Toolbox Organizer QA (Temporary)");
        var parent = app.project.items.addFolder("Empty parent"); parent.parentFolder = fixture;
        var child = app.project.items.addFolder("Empty child"); child.parentFolder = parent;
        var leaf = app.project.items.addFolder("Empty leaf"); leaf.parentFolder = child;
        var keep = app.project.items.addFolder("Selected empty"); keep.parentFolder = fixture; keep.selected = true;
        var populated = app.project.items.addFolder("Nonempty"); populated.parentFolder = fixture;
        comp = app.project.items.addComp("Organizer QA Comp", 64, 64, 1, 1, 24); comp.parentFolder = populated;
        var ids = [parent.id, child.id, leaf.id], protectedIds = {}; protectedIds[keep.id] = true;
        var removed = aetoolkitCepRemoveEmptyOrganizerFolders({folders:[child, app.project.rootFolder, fixture, leaf, keep, populated, parent],protectedIds:protectedIds});
        check(removed === 3, "Removes nested empty folders regardless of snapshot order");
        for (i = 1; i <= app.project.numItems; i++) check(!aetoolkitCepArrayContains(ids, app.project.item(i).id), "Removed folders are absent from the native project");
        check(keep.parentFolder === fixture && keep.numItems === 0, "Selected empty folder is preserved");
        check(populated.numItems === 1 && comp.parentFolder === populated, "Nonempty folder and comp are preserved");
        check(aetoolkitCepRemoveEmptyOrganizerFolders({folders:[fixture, keep, populated],protectedIds:protectedIds}) === 0, "Repeated cleanup leaves retained items intact");
        report.passed = true; report.aeVersion = app.version;
    } catch (error) { report.error = "Line " + error.line + ": " + error.toString(); }
    finally {
        if (comp) try { comp.remove(); } catch (ignoreComp) {}
        if (fixture) try { fixture.remove(); } catch (ignoreFixture) {}
        for (i = 0; i < selected.length; i++) try { selected[i].selected = true; } catch (ignoreSelection) {}
        if (undo) app.endUndoGroup(); output.open("w"); output.write(AEToolkitJSON.stringify(report)); output.close();
    }
}());
