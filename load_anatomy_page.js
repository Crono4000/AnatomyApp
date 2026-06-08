try {
    const fs = require('fs');
    const canvas = document.getElementById("canvas");
    const image = document.getElementById("imagem");
    const args = new URLSearchParams(window.location.search);

    const animal = args.get("animal");
    const file = args.get("file");
    const filepath = "./animais/" + animal + "/" + file;

    var mouseX = 0;
    var mouseY = 0;

    var mode = 0;
    var obj = null;
    var text_id = 0;
    var selected_type = "";

    function add_obj_on_canvas(objs)
    {
        if (objs[0] == "text")
        {
            var element = document.createElement("h5");
            element.textContent = objs[3];
            element.id = "text_" + text_id.toString();
            text_id++;

            const pos1 = objs[1];
            const pos2 = objs[2];

            element.style = "position: absolute; left: " + pos1.toString() + "px; top: " + pos2.toString() + "px;";
            canvas.appendChild(element);
        }
    }

    function load_canvas(animal, file)
    {
        fs.readFile(filepath, (err, data) => {
            if (err) {
                console.error(err);
                return;
            }

            obj = JSON.parse(data);
            image.src = "./animais/" + animal + "/" + obj.image;

            for (var i = 0; i < obj.objs.length; i++)
            {
                add_obj_on_canvas(obj.objs[i]);
            }
        });
    }

    function insert_object()
    {
        obj.objs.push([selected_type, mouseX, mouseY, document.getElementById("what_write").value]);
        add_obj_on_canvas(obj.objs[obj.objs.length - 1]);
    }

    function mouse_move_update(event)
    {
        mouseX = event.clientX;
        mouseY = event.clientY;
    }

    function click_document(event)
    {
        if (mode == 1)
        {
            insert_object();
        }
    }

    function edit_mode()
    {
        if (mode == 1) return;

        mode = 1;
        document.getElementById("edit_mode").style.visibility = "visible";
        document.getElementById("normal_mode").style.visibility = "hidden";

        document.addEventListener("click", click_document);
    }

    async function save()
    {
        let json = JSON.stringify(obj);
        fs.writeFile(filepath, json, (err) => {});
    }

    function normal_mode()
    {
        if (mode == 0) return;

        mode = 0;
        document.getElementById("edit_mode").style.visibility = "hidden";
        document.getElementById("normal_mode").style.visibility = "visible";

        document.removeEventListener("click", click_document);
    }

    function load_canvas_from_args()
    {
        load_canvas(animal, file);
    }

    load_canvas_from_args();
}
catch (erro)
{
    console.log(erro);
}