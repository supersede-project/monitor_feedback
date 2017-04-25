/*
 *  jQuery FaceMocion
 *
 *  https://github.com/oscaruhp/FaceMocion
 *  Author: Develoteca
 *  dimit28@gmail.com
 *  
 *  Code translated to English and made compatible with the web library by Till Dreier
 */

(function($) {
    $.fn.extend({
        faceMocion: function(options) {

            var faceMocion = this;
            var SelectorClassName = "Selector";
            var EmotionDescription = "--";
            defaults = {
                emotions: [{
                    "emotion": "like",
                    "emotionText": "I Like"
                }, {
                    "emotion": "love",
                    "emotionText": "Love"
                }, {
                    "emotion": "angry",
                    "emotionText": "Me molesta"
                }, {
                    "emotion": "funny",
                    "emotionText": "Me divierte"
                }, {
                    "emotion": "sad",
                    "emotionText": "Me entristece"
                }, {
                    "emotion": "wow",
                    "emotionText": "Me asombra"
                }],
                callback: function() {
                    //callbackhere
                }
            };
            var options = $.extend({}, defaults, options);

            $(faceMocion).each(function(index) {
                var UniqueID = Date.now();
                //$(this).attr("class", $(faceMocion).attr("class") + " " + UniqueID);
                var InitialState = "like";
                if ($(this).val() != "") {
                    InitialState = $(this).val();
                } else {
                    $(this).val('like');
                }
                EmotionDescription = InitialState;
                //ElementoIniciar = '';
                //ElementoIniciar = ElementoIniciar + '<div emotion-description="' + EmotionDescription + '" ';
                //ElementoIniciar = ElementoIniciar + 'id-reference="' + UniqueID;
                //ElementoIniciar = ElementoIniciar + '"  class="' + SelectorClassName;
                //ElementoIniciar = ElementoIniciar + ' selectorFace ' + InitialState + '"></div>';
                //$(this).before(ElementoIniciar);
                $(this).attr('emotion-description',EmotionDescription);
                $(this).attr('id-reference',UniqueID);
                $(this).attr('class','icon-input '+ SelectorClassName + ' selectorFace ' + InitialState);
            });


            $(document).ready(function() {
                EmotionBar = '<div class="faceMocion">';
                $.each(options.emotions, function(index, emo) {
                    EmotionBar = EmotionBar + '<div emotion-description="' + emo.emotionText;
                    EmotionBar = EmotionBar + '" class="' + emo.emotion + '"></div>';
                });
                EmotionBar = EmotionBar + '</div>';
                $(document.body).append(EmotionBar);
                $('.faceMocion div').hover(function() {
                    var title = $(this).attr('emotion-description');
                    //$(this).data('tipText', title).removeAttr('emotion-description');
                    $('<p class="TextMessage"></p>').text(title).appendTo('body').fadeIn('slow');
                }, function() {
                    //$(this).attr('emotion-description', $(this).data('tipText'));
                    $('.TextMessage').remove();
                }).mousemove(function(e) {
                    var RatonX = e.pageX - 40;
                    var RatonY = e.pageY - 100;
                    $('.TextMessage').css({
                        top: RatonY,
                        left: RatonX
                    })
                });
            });
            $('.' + SelectorClassName).hover(function(e) {
                SelectedEmotion = $(this);
                var PositionX = e.pageX - 20;
                var PositionY = e.pageY - 60;
                $(".faceMocion").css({
                    top: PositionY,
                    left: PositionX
                });
                $(".faceMocion").show();
            });
            //$(document).on("click", ".faceMocion div", function() {
            $(".faceMocion div").on("click", function(e) {

                SelectedEmotion.attr("class", 'icon-input ' + SelectorClassName + " selectorFace  " + $(this).attr('class'));

                SelectedInputElement = SelectedEmotion.attr("id-reference");
                $("." + SelectedInputElement).val($(this).attr('class'));

                if (typeof options.callback == "function") {
                    options.callback( $(this) );
                }

                e.stopPropagation();
            });
            $(document).mouseup(function(e) {
                $(".faceMocion").hide();
            });
            //$(faceMocion).hide();

        }
    });
})(jQuery);
