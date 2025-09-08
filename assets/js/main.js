$(document).on('af_complete', function (event, response) {
  var form = response.form;
  // Если у формы определённый id
  if (form.attr('id') === 'exampleModal') {
    // Скрываем её!
    $('#exampleModal').modal('hide');
  }
  // Иначе печатаем в консоль весь ответ
  else {
    console.log(response)
  }
});