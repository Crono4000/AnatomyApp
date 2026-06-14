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
    var selected_type = "text";
    var selected_position = null;

    var indices = null;
    var current = 0;
    var points = 0;

    image.addEventListener("load", onload_image);
    document.addEventListener("mousemove", mouse_move_update);
    document.getElementById("save_button").addEventListener("click", SaveConfig);
    document.getElementById("answer_button").addEventListener("click", answer_quiz);
    document.getElementById("retry_button").addEventListener("click", retryQuiz);
    document.getElementById("select_type").addEventListener("change", change_type);

    function getQuizIndices() {
        var array = [];
        for (let ii = 0; ii < text_id; ii++)
            array.push(ii);

        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [array[i], array[j]] = [array[j], array[i]];
        }

        return array;
    }

    function delete_element(event)
    {
        if (!(mode == 1 && selected_type == "delete"))
            return;

        const index = event.target.getAttribute("object_id");
        var indice = 0;
        for (var i = 0; i < obj.objs.length; i++)
            if(obj.objs[i][0] == index)
                indice = i;
        
        obj.objs.splice(indice, 1);
        event.target.remove();
    }

    function put_quiz_labels()
    {
        for (let ii = 0; ii < text_id; ii++)
        {
            const text_changing = document.getElementById("text_" + ii.toString());
            document.getElementById("text_" + ii.toString()).innerText = text_changing.getAttribute("num");
        }
    }

    function put_normal_labels()
    {
        document.getElementById("text_" + indices[current].toString()).style.color = "black";
        for (let ii = 0; ii < text_id; ii++)
        {
            const text_changing = document.getElementById("text_" + ii.toString());
            document.getElementById("text_" + ii.toString()).innerText = text_changing.getAttribute("answer");
        }
    }

    function exit_page()
    {
        window.location.href = "animal_page.html?animal=" + animal;
    }

    function change_type(event)
    {
        selected_type = event.target.value;
    }

    function add_obj_on_canvas(objs)
    {
        if (objs[1] == "text")
        {
            var element = document.createElement("h5");
            element.textContent = objs[4];
            element.id = "text_" + text_id.toString();
            element.setAttribute("answer", objs[4]);
            element.setAttribute("num", text_id);
            text_id++;

            const pos1 = objs[2];
            const pos2 = objs[3];

            element.style = "position: absolute; left: " + pos1.toString() + "px; top: " + pos2.toString() + "px;";
            element.style.backgroundColor = "white";
        }
        if (objs[1] == "line")
        {
            var element = drawLine(objs[2], objs[3], objs[4], objs[5]);
        }
        element.setAttribute("object_id", objs[0]);
        element.addEventListener("click", delete_element);
        canvas.appendChild(element);
    }

    function correct_object_id_problem()
    {
        obj.object_id = 0;
        for (var i = 0; i < obj.objs.length; i++)
        {
            obj.objs[i].unshift(obj.object_id);
            obj.object_id++;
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
            if (!("object_id" in obj))
                correct_object_id_problem();

            for (var i = 0; i < obj.objs.length; i++)
            {
                add_obj_on_canvas(obj.objs[i]);
            }
        });
    }

    function insert_object(event)
    {   
        const input = document.getElementById("what_write");
        if (selected_type == "text" && input.value == "")
            return ;
        if (selected_type == "text")
            obj.objs.push([obj.object_id, selected_type, mouseX, mouseY, input.value]);
        if (selected_type == "line")
        {
            if (selected_position == null)
            {
                selected_position = [mouseX, mouseY];
                return;
            } 
            obj.objs.push([obj.object_id, selected_type, selected_position[0], selected_position[1] ,mouseX, mouseY]);
        }
        obj.object_id++;
        selected_position = null;
        add_obj_on_canvas(obj.objs[obj.objs.length - 1]);
    }

    function mouse_move_update(event)
    {
        mouseX = window.scrollX + event.clientX;
        mouseY = window.scrollY + event.clientY;
    }

    function drawLine(x1, y1, x2, y2) {
        const line = document.createElement("div");
        line.style.position = "absolute";
        line.style.height = "2px";
        line.style.background = "black";
        line.style.transformOrigin = "left center";

        const dx = x2 - x1;
        const dy = y2 - y1;

        const length = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;

        line.style.left = x1 + "px";
        line.style.top = y1 + "px";
        line.style.width = length + "px";
        line.style.transform = `rotate(${angle}deg)`;

        return line;
    }

    function onload_image(event)
    {
        document.getElementById("bottom_buttons").style.marginTop = image.height.toString() + "px";
    }

    function next_input()
    {
        points++;
        document.getElementById("text_" + indices[current].toString()).style.color = "black";
        current++;
        if (current == indices.length)
            current = 0;
        document.getElementById("text_" + indices[current].toString()).style.color = "green";
        document.getElementById("points").innerText = points.toString();
    }

    function retryQuiz()
    {
        points = 0;
        if (indices != null)
            document.getElementById("text_" + indices[current].toString()).style.color = "black";
        indices = getQuizIndices();
        current = 0;
        document.getElementById("text_" + indices[current].toString()).style.color = "green";
        document.getElementById("points").innerText = points.toString();
    }

    function message(message)
    {
        document.getElementById("message").innerText = message;
    }

    function answer_quiz()
    {
        const input = document.getElementById("answer");
        if (input.value == document.getElementById("text_" + indices[current].toString()).getAttribute("answer"))
            next_input();
        else
        {
            message("The right answer was " + document.getElementById("text_" + indices[current].toString()).getAttribute("answer"));
            retryQuiz();
            input.value = "";
        }
    }

    function edit_mode()
    {
        if (mode == 1) return;
        if (mode == 2) put_normal_labels();

        mode = 1;
        message("Edit mode");
        document.getElementById("edit_mode").style.visibility = "visible";
        document.getElementById("normal_mode").style.visibility = "hidden";
        document.getElementById("quiz_mode").style.visibility = "hidden";

        image.addEventListener("click", insert_object);
    }

    async function SaveConfig()
    {
        let json = JSON.stringify(obj);
        fs.writeFile(filepath, json, (err) => {});
    }

    function normal_mode()
    {
        if (mode == 0) return;
        if (mode == 2) put_normal_labels();

        mode = 0;
        message("Normal mode");
        document.getElementById("edit_mode").style.visibility = "hidden";
        document.getElementById("normal_mode").style.visibility = "visible";
        document.getElementById("quiz_mode").style.visibility = "hidden";

        image.removeEventListener("click", insert_object);
    }

    function quiz_mode()
    {
        if (mode == 2) return;
        else put_quiz_labels();  

        mode = 2;
        message("Quiz mode");
        document.getElementById("edit_mode").style.visibility = "hidden";
        document.getElementById("normal_mode").style.visibility = "hidden";
        document.getElementById("quiz_mode").style.visibility = "visible";

        image.removeEventListener("click", insert_object);
        retryQuiz()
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