/* Data for the shared parts of the guide (rendered by engine/guide.js).
   The second value of each item is an anchor = element id in guide.html. */
Studovna.guide={
/* required: [group, [[item, anchor], …]] */
required:[
 ['Téma 1',[['Co musí student umět','tema1'],['Další položka penza','tema1-detail']]]
],
/* exam topics officially published by the teachers (never copied from past exams): [topic, [[question, anchor], …]] */
exam:[
 ['Okruh 1',[['Okruh zveřejněný vyučujícím','tema1']]]
],
/* flashcard topics */
cardTopics:{tema1:'Téma 1'},
/* flashcards: [topic, required 0/1, question, answer] */
cards:[
 ['tema1',1,'Otázka na kartičce?','Krátká odpověď, kterou si student ověří.']
]
};

/* Interactive guide widgets (calculators, clickable diagrams…).
   See subjects/bpc-rr2/guide.js for an example. */
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
}
