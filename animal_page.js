try {
    const fs = require('fs');
    const path = require("path");
    const { webUtils } = require("electron");
    const args = new URLSearchParams(window.location.search);
    const config_place = document.getElementById("config_place");

    const animal = args.get("animal");

    document.getElementById("my_form").addEventListener("submit", create_config);
    document.getElementById("my_form2").addEventListener("submit", add_image);

    function load_animals()
    {
        const items = fs.readdirSync('./animais/' + animal);
        const selected = document.getElementById("image_selected");
        selected.innerHTML = "";
        config_place.innerHTML = "";

        for (const item of items) {
            if (!/.*\.json$/.test(item)) 
            {
                var ne = document.createElement("option");
                ne.value = item;
                ne.innerText = item;
                selected.appendChild(ne);
                continue;
            }

            var ne = document.createElement("a");
            ne.textContent = item;
            ne.href = "anatomy_page.html?animal=" + animal + "&file=" + item;
            ne.classList.add("btn");
            ne.classList.add("btn-secondary");

            config_place.appendChild(ne);
            config_place.appendChild(document.createElement("br"));
        }
    }

    function create_config(event)
    {
        event.preventDefault();
        const form = event.target;

        let obj = {objs: []};
        obj.image = form.image.value;

        let json = JSON.stringify(obj);
        fs.writeFile('./animais/' + animal + "/" + form.name.value + ".json", json, (err) => {});

        bootstrap.Modal.getInstance(document.getElementById("meuModal")).hide();
        load_animals();
    }

    function add_image(event) {
        event.preventDefault();

        const form = event.target;
        const file = form.file.files[0];

        if (!file) {
            return;
        }

        const origem = webUtils.getPathForFile(file);
        const destinoPasta = path.join("./animais", animal);
        const destinoFinal = path.join(destinoPasta, path.basename(origem));

        fs.copyFileSync(origem, destinoFinal);

        bootstrap.Modal.getInstance(document.getElementById("meuModal2")).hide();
        load_animals();
    }

    load_animals();
}
catch (erro)
{
    console.log(erro);
}