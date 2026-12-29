# Карточки panda.yuyan

Карточки китайских слов и тренажёр письма иероглифов: https://nilludba.github.io/pandayuyan/

`hsk1-3.html?l=3` открывает карточки на уроке 3, так они вставлены в уроки Notion. `doroga.html?les=a3` - режим «В дороге» внутри карточек (слова и диалог урока без рук), отдельно не открывается. Наборы лежат в `p/`: один mp3 на набор и json с длинами клипов в кадрах, их собирает pack.py (исходники в файлах проекта, course-cards/src-doroga).

`kartinka.html?p=u8` - картинка урока 8 со стрелками, `?p=lico` - голова, `?p=telo` - тело, `?p=s12` - тема «Слова 12», без `?p` - список картинок HSK 1–3. Курс HSK 4–6: `?p=b8` - урок 8, `?p=t42` - «Слова 42», `?c=b` - список. Рисунки лежат в `k/`, исходники в файлах проекта, course-cards/src-kartinki.

Использованы открытые материалы:

- Озвучка слов: Yue Tan и Chen Wang, [audio-cmn](https://github.com/hugolpz/audio-cmn) / Shtooka, CC BY-SA.
- Черты иероглифов: [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), Arphic Public License.
- Письмо: [Hanzi Writer](https://github.com/chanind/hanzi-writer), MIT.
- Часть примеров: [hsk3-vocabulary](https://hanzidrill.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Распаковка данных: [tiny-inflate](https://github.com/foliojs/tiny-inflate), MIT.

- Недостающие слова (в том числе 177 слов к картинкам HSK 4–6 в `a/`), примеры и диалоги в `p/`: синтез [Kokoro](https://github.com/hexgrad/kokoro), Apache 2.0; русский голос [Piper](https://github.com/OHF-Voice/piper1-gpl) dmitri, CC0. Записи audio-cmn там перекодированы и выровнены по громкости, условия CC BY-SA те же.
- Рисунки на картинках со словами: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), (c) Microsoft Corporation, MIT.
