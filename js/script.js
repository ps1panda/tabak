$(function() {

    $('body').css('font-size', ($(window).width() * 0.009375) + 'px')
    $(window).resize((e) => {
        $('body').css('font-size', ($(window).width() * 0.009375) + 'px')
    })

    $('#nav-icon3').click(function() {
        $(this).toggleClass('open');
        $('.nav_right').toggleClass('openmenu')
    });
    $.ajax({
        type: 'GET',
        dataType: 'json',
        url: './js/test.json',
        success: function(data) {

            $('.test_title').html(data.questions[0].qtitle)
            for (var i = 0; i < (Object.keys(data.questions[0].qansw).length); i++) {
                $('.test_answers').append('<div class="test_answer"><input class="rbtn" type="radio" name="answer" id="ans' + (i + 1) + '"><label for="ans' + (i + 1) + '">' + data.questions[0].qansw[i].q + '</label></div>')
            }
        }
    });
    var qinc = 0;
    $('body').on('click', '.next', function(event) {
        event.preventDefault();
        if ($(this).hasClass('active')) {
            qinc += 1;
            $('.test_help').css('display', 'none')
            $('.next').removeClass('active')
            console.log(qinc)
            if (qinc < 6) {

                $.ajax({
                    type: 'GET',
                    dataType: 'json',
                    url: './js/test.json',
                    success: function(data) {

                        $('.test_title').html(data.questions[qinc].qtitle)
                        $('.countbox span').html((qinc + 1))
                        $('.test_answers').html('')
                        for (var i = 0; i < (Object.keys(data.questions[qinc].qansw).length); i++) {
                            $('.test_answers').append('<div class="test_answer"><input class="rbtn" type="radio" name="answer" id="ans' + (i + 1) + '"><label for="ans' + (i + 1) + '">' + data.questions[qinc].qansw[i].q + '</label></div>')
                        }
                    }
                });
            } else {
                $('.quest').css('display', 'none')
                $('.result').css('display', 'block')
            }
        } else {
            $('.test_help').css('display', 'block')

        }


    })


    $('body').on('click', '.rbtn', function() {
        $('.next').addClass('active')
    })



    /*SMOKE COUNT********************************/
    var onesiga
    var manysiga
    $('#price').keyup((e) => {

        console.log($('#price').val() / 20)
        onesiga = $('#price').val() / 20
        manysiga = $('#perday').val()
        $('.month').html((manysiga * onesiga) * 31)
        $('.sixmonth').html((manysiga * onesiga) * (31 * 6))
        $('.year').html((manysiga * onesiga) * (31 * 12))
        $('.fiveyear').html((manysiga * onesiga) * (31 * 60))
    })
    $('#perday').keyup((e) => {

        onesiga = $('#price').val() / 20
        manysiga = $('#perday').val()
        $('.month').html((manysiga * onesiga) * 31)
        $('.sixmonth').html((manysiga * onesiga) * (31 * 6))
        $('.year').html((manysiga * onesiga) * (31 * 12))
        $('.fiveyear').html((manysiga * onesiga) * (31 * 60))
    })
})