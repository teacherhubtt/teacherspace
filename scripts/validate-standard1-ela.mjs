import assert from "node:assert/strict";
import { standard1Subjects } from "../public/standard1-data.js";
import { standard1Extensions } from "../public/standard1-extensions.js";
import { standard1ELAComplete } from "../public/standard1-ela-complete.js";
import { standard1ELAEnrichment } from "../public/standard1-ela-enrichment.js";

const subjects=standard1Subjects.map(subject=>({...subject,lessons:[...subject.lessons,...(standard1Extensions[subject.id]||[])]}));
const ela=subjects.find(subject=>subject.id==="ela");
assert.ok(ela,"Standard 1 ELA subject must exist");
ela.lessons.push(...standard1ELAComplete);
const lessons=ela.lessons;
const ids=lessons.map(lesson=>lesson.id);
assert.equal(lessons.length,47,"Expected 47 sequenced Standard 1 ELA lessons");
assert.equal(new Set(ids).size,ids.length,"ELA lesson IDs must be unique");
assert.equal(standard1ELAComplete.length,42,"All additional ELA lessons must be included");
assert.ok(standard1ELAComplete.every(lesson=>Array.isArray(lesson.objectives)&&lesson.objectives.length>0),"Every new ELA lesson must state explicit learning objectives");
const legacyIds=["ela-listen-talk","ela-reading","ela-writing","ela-story-sequence","ela-word-families"];
assert.ok(legacyIds.every(id=>ids.includes(id)),"All five original ELA lessons must remain in the sequence");
const units=standard1ELAEnrichment.units;
const unitIds=units.flatMap(unit=>unit.lessonIds);
assert.equal(units.length,5,"ELA must have five modules");
assert.equal(unitIds.length,ids.length,"Every ELA lesson must belong to one module");
assert.equal(new Set(unitIds).size,unitIds.length,"A lesson must not appear in more than one module");
assert.deepEqual([...unitIds].sort(),[...ids].sort(),"Module coverage must match the complete ELA lesson set");
for(const unit of units){
  assert.equal(unit.check.length,5,"Each module must have a five-question assessment");
  assert.ok(standard1ELAEnrichment.practice[unit.id]?.length>=3,"Each module needs lesson practice questions");
}
for(const lesson of lessons){
  assert.ok(lesson.quiz?.opts?.length>=3,"Every lesson needs a formative question");
  assert.ok(standard1ELAEnrichment.videos[lesson.id],"Every lesson needs a curated video or video-library resource");
  const toolKey=standard1ELAEnrichment.interactiveByLesson[lesson.id];
  assert.ok(toolKey&&standard1ELAEnrichment.tools[toolKey],"Every lesson needs an interactive learning resource");
  for(const resource of lesson.resources||[]) if(resource.url) assert.ok(resource.url.startsWith("https://"),"Resource URLs must use HTTPS: "+resource.url);
  if(lesson.embed) assert.ok(lesson.embed.src.startsWith("https://"),"Embedded activities must use HTTPS");
}
assert.equal(Object.keys(standard1ELAEnrichment.videos).filter(id=>ids.includes(id)).length,ids.length,"Video mapping must cover all ELA lessons");
assert.equal(Object.keys(standard1ELAEnrichment.interactiveByLesson).filter(id=>ids.includes(id)).length,ids.length,"Interactive mapping must cover all ELA lessons");
console.log("Standard 1 ELA validation passed: 47 lessons, 5 modules, 47 video pathways, 47 interactive pathways, 25 module assessment questions.");
