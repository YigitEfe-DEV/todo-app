# To-Do List --- JavaScript Öğrenme Dokümantasyonu

Bu projeyi geliştirirken JavaScript'in temel yapılarını yalnızca ezberlemek yerine, hangi problemi çözdüklerini ve uygulamamda neden kullanıldıklarını anlamayı amaçladım. Bu belge öğrenme sürecimi ve proje içerisindeki örnekleri içerir.

## 1. Projenin teknolojileri

HTML ile sayfanın yapısını, CSS ile görünümünü, Vanilla JavaScript ile görev ekleme, silme, düzenleme, tamamlama ve filtreleme işlemlerini oluşturdum. Vanilla JavaScript, ek bir JavaScript framework'ü kullanmadan çalışmamı sağlıyor. Projem frontend tabanlıdır; ayrı bir backend veya veritabanı kullanmaz. Görevler tarayıcıdaki localStorage alanında saklanır.

## 2. Değişkenler ve veri tipleri

Değişkenleri uygulamadaki verileri saklamak ve daha sonra kullanmak için öğrendim. `var`, `let` ve `const` değişken tanımlamak için kullanılır. `let` yeniden değer alabilir, `const` yeniden atanamaz, `var` ise fonksiyon kapsamına sahiptir. `const` ile tanımlanan bir dizinin içeriği yine de değiştirilebilir.

``` javascript
var gorevler = [];
var yazi = "Ders çalış";
var yapildi = false;
var index = 0;
```

Bu örnekte array görevleri, string görev metnini, boolean tamamlanma durumunu, number ise sayısal değerleri temsil eder.

## 3. Scope (kapsam)

Değişkenlere kodun hangi bölümlerinden erişebileceğimi anlamak için scope kavramını öğrendim.

``` javascript
var gorevler = [];

function sil(index) {
    gorevler.splice(index, 1);
}
```

`gorevler` fonksiyon dışında tanımlandığı için uygulamadaki fonksiyonlar aynı diziye erişebilir. `index` ise fonksiyonun yerel parametresidir. `let` ve `const` blok kapsamına, `var` fonksiyon kapsamına sahiptir.

## 4. Array (dizi)

Birden fazla görevi tek bir yapı içerisinde saklamak için dizileri öğrendim. Dizilerin index değerleri sıfırdan başlar.

``` javascript
var gorevler = ["Ders", "Kitap", "Spor"];
gorevler.push("Yürüyüş");
gorevler.splice(1, 1);
```

-   `push()` dizinin sonuna eleman ekler.
-   `splice(1, 1)` birinci indexten başlayarak bir eleman siler.
-   `length` dizinin eleman sayısını verir.
-   `gorevler[0]` ilk elemana erişir.

Bu işlemlerden sonra dizide Ders, Spor ve Yürüyüş kalır. Projemde görev eklemek ve silmek için bu metotları kullanıyorum.

## 5. Object (nesne)

Bir görevin yalnızca metinden oluşmadığını, tamamlanma durumu ve tarih gibi bilgileri de taşıması gerektiğini öğrendim. Bu nedenle her görevi bir nesne olarak saklıyorum.

``` javascript
var yeniGorev = {
    text: yazi,
    yapildi: false,
    tarih: tarih
};
gorevler.push(yeniGorev);
```

`text`, `yapildi` ve `tarih` nesnenin özellikleridir. `gorevler[0].text` ilk görevin metnine erişir. `gorevler[0].yapildi = true` ilk görevi tamamlandı olarak işaretler.

## 6. Koşullar ve karşılaştırma operatörleri

Uygulamanın farklı durumlarda farklı kararlar vermesi için `if` ve `else` yapılarını öğrendim.

``` javascript
if (yazi == "") {
    alert("lutfen bir gorev yazin!");
    return;
}
```

Bu kontrol boş görevlerin eklenmesini engeller. `=` değer atar, `==` eşitliği kontrol eder, `===` ise tür dönüşümü yapmadan eşitliği kontrol eder. `!=`, `>`, `<`, `>=` ve `<=` diğer karşılaştırma operatörleridir.

Görevin tamamlanma durumunu değiştirmek için `if/else` kullanabilirim:

``` javascript
if (gorevler[index].yapildi == false) {
    gorevler[index].yapildi = true;
} else {
    gorevler[index].yapildi = false;
}
```

Bu işlem toggle, yani durumu tersine çevirme olarak adlandırılır.

## 7. alert ve return arasındaki fark

`alert()` kullanıcıya uyarı gösterir ancak fonksiyonu sonlandırmaz. `return` fonksiyonu sonlandırır ve isteğe bağlı olarak bir değer döndürür. Boş görev kontrolünde ikisini birlikte kullanmamın nedeni hem kullanıcıyı bilgilendirmek hem de geçersiz ekleme işlemini durdurmaktır.

## 8. Mantıksal operatörler

Birden fazla koşulu birlikte değerlendirmek için mantıksal operatörleri öğrendim.

  Operatör   Anlamı
  ---------- --------------------------------------------
  `&&`       VE: iki boolean koşul da doğru olmalı
  `\|\|`     VEYA: en az bir boolean koşul doğru olmalı
  `!`        DEĞİL: boolean değeri tersine çevirir

Projemde filtreleme sırasında seçilen filtreyi ve görevin tamamlanma durumunu birlikte kontrol ediyorum.

``` javascript
if (filtre == "yapildi" && gorevler[i].yapildi == false) {
    continue;
}
```

## 9. For döngüsü

Görev sayısı sürekli değişebileceği için her görevi ayrı ayrı kontrol etmek yerine döngü kullanmayı öğrendim.

``` javascript
for (var i = 0; i < gorevler.length; i++) {
    if (gorevler[i].text.toLowerCase() == yazi.toLowerCase()) {
        alert("bu gorev zaten listede var");
        return;
    }
}
```

`var i = 0` başlangıç değeridir, `i < gorevler.length` devam koşuludur, `i++` her tur sonunda indexi bir artırır. Bu döngü aynı görevin tekrar eklenmesini engeller. `toLowerCase()` büyük ve küçük harf farklılıklarını azaltır; örneğin `Kitap` ve `KITAP` eşleşir. Türkçedeki noktalı ve noktasız I için ayrıca yerel dil kurallarına dikkat etmek gerekir.

## 10. continue, break ve return

Döngülerin akışını kontrol etmek için bu komutları inceledim.

  Komut        Görevi
  ------------ --------------------------------------------
  `continue`   Mevcut turu atlar, sonraki tura geçer.
  `break`      Döngüyü bitirir, fonksiyon devam edebilir.
  `return`     Fonksiyonun tamamını bitirir.

Filtreleme sırasında `continue` kullanmak görevleri diziden silmeden ekranda göstermememi sağlar. Tekrarlanan görev kontrolünde ise `return` kullanarak ekleme işlemini tamamen durduruyorum. `break` kavramını karşılaştırma amacıyla öğrendim; burada projemde kullanıldığını iddia etmiyorum.

## 11. Fonksiyonlar, parametreler ve argümanlar

Tekrar kullanılabilir kod blokları oluşturmak için fonksiyonları incelemeye başladım.

``` javascript
function sil(index) {
    gorevler.splice(index, 1);
    kaydet();
    listeyiGoster();
}

sil(2);
```

`index` parametredir, `2` ise fonksiyon çağrısında verilen argümandır. Böylece her görev için ayrı bir silme fonksiyonu yazmam gerekmez. Silme işleminden sonra verileri kaydedip listeyi yeniden gösteriyorum.

## 12. Bugün çalışılacak konular

- [ ] Event: `onclick`, `ondblclick` ve `addEventListener`
- [ ] `JSON.parse` ve `JSON.stringify`

## Sonuç

Bu öğrenme sürecinde görevlerin diziler ve nesnelerle nasıl temsil edildiğini, koşullarla nasıl kontrol edildiğini ve döngülerle nasıl işlendiğini anlamaya odaklandım. Amacım projemdeki her kod satırının ne yaptığını ve neden yazıldığını açıklayabilmek. Öğrenme sürecim ilerledikçe bu belgeyi güncelleyeceğim.
