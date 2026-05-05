$(function () {

    var $lastClicked;

    function addTarefa(text) {
        var $tarefa = $("<div />")
            .addClass("tarefa-item")
            .append($("<div />")
                .addClass("tarefa-texto")
                .text(text))
            .append($("<div />")
                .addClass("tarefa-delete"))
            .append($("<div />")
                .addClass("clear"));

        $("#tarefa-lista").append($tarefa);

        $tarefa.click(onTarefaItemClick);

        $(".tarefa-delete").click(onTarefaDeleteClick);
    }

    function onTarefaKeydown(event) {
        if (event.which === 13) {
            addTarefa($("#tarefa").val());
            $("#tarefa").val("");
        }
    }

    function onTarefaDeleteClick() {
        $(this).parent('.tarefa-item')
            .off('click')
            .hide('slow', function () {
                $(this).remove();
            });
    }

    function savePendingEdition($tarefa) {
        var text = $tarefa.children('.tarefa-edit').val();
        $tarefa.empty();

        // substitui o código comentado pelo código a seguir para evitar a vulnerabilidade de XSS
        // $tarefa.append("<div class='tarefa-texto'>" + text + "</div>")
        //     .append("<div class='tarefa-delete'></div>")
        //     .append("<div class='clear'></div>");

        $tarefa.append($("<div />")
            .addClass("tarefa-texto")
            .text(text))
            .append($("<div />")
                .addClass("tarefa-delete"))
            .append($("<div />")
                .addClass("clear"));

        $(".tarefa-delete").click(onTarefaDeleteClick);

        $tarefa.click(onTarefaItemClick);
    }

    function onTarefaEditKeydown(event) {
        if (event.which === 13) {
            savePendingEdition($lastClicked);
            $lastClicked = undefined;
        }
    }

    function onTarefaItemClick() {

        if (!$(this).is($lastClicked)) {
            if ($lastClicked !== undefined) {
                savePendingEdition($lastClicked);
            }
            $lastClicked = $(this);

            var text = $lastClicked.children('.tarefa-texto').text();

            // substitui o código comentado pelo código a seguir para evitar a vulnerabilidade de XSS
            // var html = "<input type='text' " +
            //     "class='tarefa-edit' value='" +
            //     text + "'>";
            // $lastClicked.html(html);

            $lastClicked.empty()
                .append($("<input />")
                    .attr("type", "text")
                    .addClass("tarefa-edit")
                    .val(text));

            $(".tarefa-edit").keydown(onTarefaEditKeydown);
        }
    }



    $("#tarefa").keydown(onTarefaKeydown);

    $(".tarefa-delete").click(onTarefaDeleteClick);

    $(".tarefa-item").click(onTarefaItemClick);

});