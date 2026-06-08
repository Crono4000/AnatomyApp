try {
    const fs = require('fs');
    const animal_place = document.getElementById("animal_place");

    function load_animals()
    {
        const items = fs.readdirSync('./animais');

        for (const item of items) {
            var ne = document.createElement("button");
            ne.textContent = item;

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