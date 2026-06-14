try {
    const fs = require('fs');
    const animal_place = document.getElementById("animal_place");

    function load_animals()
    {
        const items = fs.readdirSync('./animais');

        for (const item of items) {
            var ne = document.createElement("a");
            ne.textContent = item;
            ne.href = "animal_page.html?animal=" + item;
            ne.classList.add("btn");
            ne.classList.add("btn-secondary");

            animal_place.appendChild(ne);
            animal_place.appendChild(document.createElement("br"));
        }
    }

    load_animals();
}
catch (erro)
{
    console.log(erro);
}