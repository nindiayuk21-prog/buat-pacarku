// isi ucapan surat - bebas edit kata-katanya di sini
const LETTER_DATA = {
    greeting: 'HAPPY NEW YEAR SAYANGGG!!',
    paragraphs: [
        'akhirnya kita sampe di tahun yang baru lagi yaa, rasanya agak ngga nyangka kita udah sejauh ini, udah melewati banyak hari, banyak cerita, banyak kejadian, dan banyak hal yang mungkin dulu ngga pernah kita bayangin bakal kita lewati sama sama. kalo diinget-inget lagi, ternyata udah banyak banget hal yang terjadi sejak awal kita kenal, ada hari-hari yang menyenangkan, ada hari yang melelahkan, ada banyak tawa, ada air mata, bahkan mungkin ada beberapa hal yang sempet membuat kita sama-sama sedih. tapi dari semua itu, aku tetep bersyukur karena sampe sekarang masih bisa mengenal kamu, masih bisa punya kamu di hidup aku, dan masih punya kesempatan buat menjalani tahun yang baru ini sama kamu.',

        'makasi banyak yaa sayangg, sudah jadi bagian dari hidup aku sejak 2023 sampe sekarang. ga pernah kepikiran sebelumnya kalo seseorang yang awalnya tanya "boleh kenalan" di tele ternyata bisa jadi seseorang yang sepenting itu buat aku. makasi yaa sayangg udah hadir dan bawa banyak crita ke dalam hari-hari aku. makasi untuk setiap waktu yang kamu luangkan, setiap perhatian yang kamu kasih, setiap usaha yang kamu lakukan, kalimat "bolee sayangg, aku usahain yaa" setiap permintaanku, dan setiap momen yang akhirnya jadi kenangan berharga buat aku. mungkin aku ngga slalu bisa mengungkapkan seberapa besar aku sayang dan menghargai semua itu, tapi aku harap kamu ngga pernah merasa kalo keberadaan kamu selama ini biasa aja buat aku. because you mean so much more to me than you know.',

        'aku juga mau bilang makasi karena sampe sekarang kamu masih mau memilih aku. di antara banyaknya orang yang bisa kamu temui, banyaknya pilihan yang mungkin kamu punya, kamu masih mau menjadikan aku seseorang yang ingin kamu ajak menjalani hari-hari kamu. aku bener-bener bersyukur untuk itu, aku ga pernah nganggep pilihan kamu untuk tetep sama aku sebagai sesuatu yang kecil. aku tau setiap orang punya banyak pilihan dalam hidupnya, dan aku seneng karena sejauh ini kamu masih memlih buat ada di sini sama aku. aku juga mau terus memilih kamu, bukan cuma waktu semuanya kerasa mudah dan menyenangkan, tapi juga waktu kita lagi melewati hari-hari yang tidak begitu baik. semoga kita ngga pernah bosan untuk saling memilih dan ngga lupa buat saling menghargai yaa sayangg.',

        'maafin aku yaa sayang kalo slama ini masih banyak sikap dan perkataan aku yang kurang tepat. mungkin ada beberapa hal yang pernah aku lakukan tanpa sadar buat kamu kecewa, sedih, atau merasa kurang dimengerti. aku tau aku juga bukan seseorang yang slalu bisa bersikap dengan benar. masih banyak hal yang perlu aku pelajari, masih banyak kekurangan yang perlu aku perbaiki, dan mungkin selama prosesnya aku juga masih akan melakukan kesalahan. tapi aku bener-bener pengen jadi seseorang yang lebih baik, bukan cuma buat diriku sendiri, dan orang lain tapi juga buat hubungan yang kita jalani. makasi karena masih mau nrima aku dengan segala kurang dan lebihnya, masih mau mengenal aku lebih jauh, dan masih mau ngasih aku kesempatan buat kita terus belajar satu sama lain.',

        'untuk tahun ini, aku ga berharap smuanya bisa slalu berjalan sesuai keinginan kita. aku tau pasti akan ada hari dimana kita sama-sama cape, beda pendapat, salah paham, atau perkataan yang tanpa sengaja buat salah satu dari kita merasa sedih. tapi aku berharap apapun yang nantinya kita hadapi, kita ga langsung nyerah satu sama lain. aku pengen kita bisa lebih terbuka, lebih sabar dalam memahami satu sama lain, dan lebih berani membicarakan apa yang sebenernya kita rasain. kalo ada yang kurang, semoga kita mau memperbaikinya sama-sama. kalo ada yang buat sedih, semoga kita mau saling mendengarkan dan mencoba melihat dari sudut pandang satu sama lain. aku pengen kita tetep punya keinginan buat menjaga hubungan ini, bukan cuma karena udah melewati banyak hal sama-sama tapi karena emang masih pengen menjalani lebih banyak hal sama-sama.',

        'aku masih punya banyak skali hal yang pengen aku lakuin sama kamu. aku masih pengen ketemu kamu, aku masih mau pergi ke banyak tempat sama kamu, nyobain makanan baru, photobooth wkwkw, ngobrol tentang hal-hal ngga penting karena itu penting hehe, saling crita tentang kejadian hari ini, bercanda di jalan sampe diliatin orang, dan lakuin banyak hal sederhana lainnya yang mungkin suatu saat jadi kenangan paling kita rindukan. aku masih pengen ngrayain keberhasilan-keberhasilan kamu, ndengerin crita tentang hal yang lagi kamu usahain, liat kamu mencapai satu persatu impian kamu, dan menjadi salah satu orang yang ikut bangga liat kamu berhasil ndapetin sesuatu yang slama ini kamu perjuangin. aku pengen tetep ada dimana hari-hari kamu lagi ga berjalan sesuai harapan. aku pengen kamu tau kalo kamu punya seseorang yang ikut seneng kalo kamu bahagia dan slalu mendoakan hal-hal baik buat kamu.',

        'thank you for being my favorite person. thank you for making ordinary days feel a little more special. aku harap kamu ngga pernah lupa seberapa berharganya kamu buat aku, dan semua hal kecil yang kita lewatin selalu bisa kita kenang nanti. bahkan mungkin beberapa hal yang sekarang terasa biasa saja, suatu hari nanti justru jadi cerita yang paling sering kita bicarakan sambil tersenyum. i hope we get to make a lot more memories together, because there are still so many things I want to experience with you.',

        'sayangg, jangan trlalu keras sama diri kamu sndiri yaa, aku tau kamu punya banyak hal yang pengen kamu capai dan banyak tanggung jawab yang lagi kamu usahain. aku berharap tahun ini membawa lebih banyak kemudahan buat kamu, semoga segala urusan kamu dilancarkan, segala usaha kamu mendapatkan hasil yang baik, dan kamu slalu diberi kesehatan buat menjalani semuanya. jangan lupa nikmati hal-hal kecil di tengah kesibukan kamu, aku pengen kamu punya banyak alasan buat tersenyum, punya banyak wkatu buat nglakuin hal yang kamu suka, dan bisa liat kalo smua usaha kamu slama ini juga layak buat kamu banggain. i wish you nothing but good things, sayangg. kamu pantas mendapatkan banyak hal baik dan aku harap tahun ini akan membawa banyak kebahagiaan buat kamu.',

        'dan satu hal lagi, aku harap kita bisa terus sama-sama yaa. aku masih pengen punya kamu di tahun ini, tahun depan, dan tahun-tahun setelahnya, kapanpun itu. aku pengen kita tetep saling memilih, saling menjaga perasaan, saling menghargai, dan ga lupa kalo hubungan ini dijalani dua orang yang sama-sama punya hati dan perasaan. aku ngga minta kita jadi pasangan yang sempurna, aku cuma mau kita sama-sama punya niat buat menjaga apa yang udah kita punya. aku pengen kita bisa saling percaya, jujur, dan ngga buat satu sama lain merasa harus mempertanyakan apakah dirinya masih diinginkan atau tidak. i want us to keep choosing each other, even when things get a little difficult.',

        'sekali lagi, happy new year my lovee. semoga tahun ini lebih banyak bahagianya, lebih sedikit nangisnya, lebih banyak ketawanya, dan semoga aku masih jadi salah satu alasan kamu tersenyum setiap hari. heheh agak narsis cegil dikit gapapa yaa? semoga ada lebih banyak hari yang bisa kita habiskan sama-sama, lebih banyak photobooth yang bisa kita simpen, lebih banyak tempat yang bisa kita datengin, lebih banyak crita lucu yang nantinya bisa kita inget-inget lagi (walaupun aku lupaan) wkakkaa. aku harap tahun ini jadi salah satu tahun yang baik buat kamu dan kita.',

        'jangan bosen-bosen sama aku yaa sayangg, aku masih mau ganggu hari-hari kamu dengan crita randomku, pertanyaan ga masuk akal, ngasih tau hal-hal lucu yang aku temuin, masih mau tanya tentang hari kamu, dan masih mau jadi orang yang kamu cari waktu kamu pengen berbagi sesuatu. i hope I can keep making you happy in my own little ways, just like you have made my days special.',

        'here\'s to more years, more memories, more laughter, and more love. semoga ini bukan cuma tahun baru yang kita sambut bersama, tapi juga awal dari lebih banyak cerita indah yang akan kita buat berdua.',

        'stay healthy, stay happy, and stay with me. aku sayangg kamu, banyak sekali, lebih dari yang bisa aku jelaskan lewat tulisan sepanjang ini. thank you for being you, and thank you for choosing me. i hope I get to love you for many more years.'
    ],
    closing: 'LOVE YOUUU SO MUCHHH, SAYANGGGG!! 💗'
};

function renderLetter() {
    const greetingEl = document.getElementById('letterGreeting');
    const bodyEl = document.getElementById('letterBody');
    const closingEl = document.getElementById('letterClosing');
    if (!greetingEl || !bodyEl) return;

    greetingEl.textContent = LETTER_DATA.greeting;
    bodyEl.innerHTML = '';

    LETTER_DATA.paragraphs.forEach(function (text) {
        const p = document.createElement('p');
        p.textContent = text;
        bodyEl.appendChild(p);
    });

    if (closingEl) {
        closingEl.textContent = LETTER_DATA.closing;
    }
}
