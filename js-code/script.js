// speech Word Function
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const loadLeson = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then((res) => res.json())
        .then((json) => displayLeson(json.data));

}

const removeActiveClass=()=>{
    const removeActive=document.querySelectorAll(".lesson-btn");
    removeActive.forEach(btn=> btn.classList.remove("active"));
}

const manageSpinner=(status)=>{
    if(status==true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("word-container").classList.add("hidden");
        
    }
    else{
        document.getElementById("word-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

const LoadLevelWord = (id) => {
    manageSpinner(true);
    // console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    // console.log(url);

    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActiveClass();
            const clickedBtn=document.getElementById(`lesson-btn-${id}`);
            clickedBtn.classList.add("active");
            displayLevelWord(data.data)
        });
    

}

const wordSyno=(syno)=>{
    const htmlElement=syno.map((el)=>
        `<span class="btn">${el}</span>`);
    return htmlElement.join(" ");
}

const loadWordDetail= async (id)=>{
    const url=`https://openapi.programming-hero.com/api/word/ ${id}`;
    const res= await fetch(url);
    const detail= await res.json();
    displayWordDetail(detail.data);
}

const displayWordDetail=(word)=>{
    // console.log(word);
    const modal=document.getElementById("modal");
    const newModalInfo=document.createElement("div");
    modal.innerHTML="";
    newModalInfo.innerHTML=(`
        <h3 class="text-lg font-bold">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})!</h3>
            <p class="py-4">Meaning</p>
            <p>${word.meaning}</p>
            <p class="py-4">Example</p>

            <p>${word.sentence}</p>
            <p>সমার্থক শব্দ গুলো</p>

            <div class="">
                <div>${wordSyno(word.synonyms)}</div>
            </div>
            <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button, it will close the modal -->
                    <button class="btn btn-primary">Complete Learning</button>
                </form>
            </div>
        `)

        modal.append(newModalInfo);
        my_modal_4.showModal();
        

}
const displayLevelWord = (words) => {
    // console.log(words);
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML="";

    if(words.length==0){
        wordContainer.innerHTML=`
            <div class=" col-span-full mx-auto text-center space-y-5">
            <img class=" mx-auto" src="./assets/alert-error.png" alt="">
            <p class=" text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class=" font-bold text-4xl">নেক্সট Lesson এ যান।</h2>
            </div>
        `;
        manageSpinner(false);
        return;
        
    }

    words.forEach((word) => {
        // console.log(word);

        const card = document.createElement("div");

        card.innerHTML = `
        <div class=" bg-white px-5 pt-10 pb-2 shadow-sm rounded-xl text-center space-y-3">
            <h2 class=" font-bold text-2xl">${word.word ? word.word : "NO Word"}</h2>
            <p class=" font-semibold">Meaning /Pronounciation</p>
            <div class=" text-2xl font-bold font-bangla">"${word.meaning ? word.meaning : "Meaning Not Found"} / ${word.pronunciation ? word.pronunciation : "Pronunciation Not Found"}"</div>

            <div class="flex justify-between items-center pt-5">
                <button onclick="loadWordDetail(${word.id})" class="btn "><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn" onclick="pronounceWord('${word.word}')"><i class="fa-solid fa-volume-high"></i></button>
                
            </div>
        </div>
        `;
        wordContainer.append(card);

    });
    manageSpinner(false);
}

const displayLeson = (lesson) => {

    // 1. get the container and empty that 

    const lessonContainer = document.getElementById("level-container");
    lessonContainer.innerHTML = ""

    // 2. get into every lesson

    for (let less of lesson) {
        //     3. create element 
        //     4. append child in parent container

        const lessonDiv = document.createElement("div");

        lessonDiv.innerHTML = `
            <button id="lesson-btn-${less.level_no}" onclick="LoadLevelWord(${less.level_no})" class="btn btn-outline btn-info lesson-btn">
                <i
                                        class="fa-brands fa-leanpub"></i>Lesson ${less.level_no}
            </button>
        `;
        lessonContainer.append(lessonDiv);
    }

    // console.log(less);
};

document.getElementById("search-btn").addEventListener("click",()=>{
    removeActiveClass();
    const input=document.getElementById("input-search");
    const inputVlaue= input.value.trim().toLowerCase();
    console.log(inputVlaue);
    input.value="";
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res=>res.json())
    .then(data=>{
        const allWord=data.data;
        const filterWord=allWord.filter((word)=>
        word.word.toLowerCase().includes(inputVlaue)
        );
        displayLevelWord(filterWord);
    });
})

loadLeson();