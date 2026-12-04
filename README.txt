NFC DIJITAL KARTVIZIT - KULLANIM

1) Siteyi denemek:
   index.html dosyasina cift tiklayarak tarayicida acin.

2) Bilgileri degistirmek:
   script.js dosyasini Not Defteri veya VS Code ile acin.
   profile bolumundeki name, initials, title, description alanlarini duzenleyin.
   WhatsApp numarasi hazir: 905516516161
   LinkedIn adresinizi linkedin alanina tirnak icinde yazin.
   E-posta ve telefon alanlarini da isterseniz doldurun.

3) Profil fotografi eklemek:
   Fotograf dosyanizi images klasorune profile.jpg adi ile koyun.
   index.html dosyasinda avatar bolumundeki su satirin yorum isaretlerini kaldirin:
   <!-- <img src="images/profile.jpg" alt="Profil fotoğrafı"> -->
   Yani satir su hale gelmeli:
   <img src="images/profile.jpg" alt="Profil fotoğrafı">
   Ayni bolumdeki <span id="initials">AD</span> satirini silebilirsiniz.

4) Ucretsiz yayinlama:
   GitHub hesabinizda yeni bir repository olusturun.
   Bu klasordeki dosyalari yukleyin.
   Repository > Settings > Pages bolumunde Deploy from a branch secin.
   Branch olarak main ve folder olarak /(root) secip Save'e basin.
   GitHub Pages size bir web adresi verecektir.

5) NFC karta yazma:
   Telefonunuzda NFC Tools gibi bir uygulama ile Write > Add a record > URL secin.
   GitHub Pages web adresinizi karta yazin.
   Artik telefon karta dokunduruldugunda sayfa acilir.

Not: Google Fonts internet baglantisi varsa kullanilir; baglanti yoksa sistem fontu kullanilir.
