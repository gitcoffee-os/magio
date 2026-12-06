import Foundation

/// What the share extension says, in the phone's language. The extension shows at most a
/// notification or a one-button alert, so its few lines live here instead of a strings
/// table per language in the Xcode project.
struct ShareStrings {
    /// Notification body when the share opened a draft.
    let openDraft: String
    /// Notification body when every item was refused; the app names them.
    let nothingTaken: String
    /// Alert shown when notifications are off.
    let savedTitle: String
    let savedMessage: String
    /// Alert shown when notifications are off and nothing could be attached; the app
    /// names each refused item once it is opened.
    let failedTitle: String
    let failedMessage: String
    let ok: String

    static func forPreferredLanguages(_ preferences: [String] = Locale.preferredLanguages) -> ShareStrings {
        let language = Bundle.preferredLocalizations(from: Array(table.keys), forPreferences: preferences).first
        return language.flatMap { table[$0] } ?? table["en"]!
    }

    static let table: [String: ShareStrings] = [
        "en": .init(
            openDraft: "Tap to open the draft in Magio",
            nothingTaken: "Magio couldn't attach this. Tap to see why",
            savedTitle: "Saved to Magio",
            savedMessage: "Open Magio to continue in a new draft.",
            failedTitle: "Couldn't attach to Magio",
            failedMessage: "Open Magio to see why.",
            ok: "OK"),
        "ar": .init(
            openDraft: "اضغط لفتح المسودة في Magio",
            nothingTaken: "تعذّر على Magio إرفاق هذا. اضغط لمعرفة السبب",
            savedTitle: "تم الحفظ في Magio",
            savedMessage: "افتح Magio للمتابعة في مسودة جديدة.",
            failedTitle: "تعذّر الإرفاق في Magio",
            failedMessage: "افتح Magio لمعرفة السبب.",
            ok: "حسنًا"),
        "de": .init(
            openDraft: "Tippen, um den Entwurf in Magio zu öffnen",
            nothingTaken: "Magio konnte das nicht anhängen. Tippen für Details",
            savedTitle: "In Magio gespeichert",
            savedMessage: "Öffne Magio, um in einem neuen Entwurf weiterzumachen.",
            failedTitle: "Anhängen in Magio fehlgeschlagen",
            failedMessage: "Öffne Magio, um den Grund zu sehen.",
            ok: "OK"),
        "es": .init(
            openDraft: "Toca para abrir el borrador en Magio",
            nothingTaken: "Magio no pudo adjuntar esto. Toca para ver el motivo",
            savedTitle: "Guardado en Magio",
            savedMessage: "Abre Magio para continuar en un borrador nuevo.",
            failedTitle: "No se pudo adjuntar en Magio",
            failedMessage: "Abre Magio para ver el motivo.",
            ok: "OK"),
        "fr": .init(
            openDraft: "Touchez pour ouvrir le brouillon dans Magio",
            nothingTaken: "Magio n'a pas pu joindre ceci. Touchez pour voir pourquoi",
            savedTitle: "Enregistré dans Magio",
            savedMessage: "Ouvrez Magio pour continuer dans un nouveau brouillon.",
            failedTitle: "Impossible de joindre dans Magio",
            failedMessage: "Ouvrez Magio pour voir pourquoi.",
            ok: "OK"),
        "he": .init(
            openDraft: "הקש כדי לפתוח את הטיוטה ב-Magio",
            nothingTaken: "Magio לא הצליח לצרף את זה. הקש כדי לראות למה",
            savedTitle: "נשמר ב-Magio",
            savedMessage: "פתח את Magio כדי להמשיך בטיוטה חדשה.",
            failedTitle: "לא ניתן לצרף ב-Magio",
            failedMessage: "פתח את Magio כדי לראות למה.",
            ok: "אישור"),
        "ja": .init(
            openDraft: "タップしてMagioで下書きを開く",
            nothingTaken: "Magioに添付できませんでした。タップして理由を確認",
            savedTitle: "Magioに保存しました",
            savedMessage: "Magioを開くと新しい下書きで続けられます。",
            failedTitle: "Magioに添付できませんでした",
            failedMessage: "Magioを開いて理由を確認してください。",
            ok: "OK"),
        "ko": .init(
            openDraft: "탭하여 Magio에서 초안 열기",
            nothingTaken: "Magio에 첨부하지 못했습니다. 탭하여 이유 보기",
            savedTitle: "Magio에 저장됨",
            savedMessage: "Magio를 열어 새 초안에서 계속하세요.",
            failedTitle: "Magio에 첨부하지 못했습니다",
            failedMessage: "Magio를 열어 이유를 확인하세요.",
            ok: "확인"),
        "nl": .init(
            openDraft: "Tik om het concept in Magio te openen",
            nothingTaken: "Magio kon dit niet bijvoegen. Tik om te zien waarom",
            savedTitle: "Bewaard in Magio",
            savedMessage: "Open Magio om verder te gaan in een nieuw concept.",
            failedTitle: "Bijvoegen in Magio mislukt",
            failedMessage: "Open Magio om te zien waarom.",
            ok: "OK"),
        "pl": .init(
            openDraft: "Stuknij, aby otworzyć szkic w Magio",
            nothingTaken: "Magio nie mógł tego dołączyć. Stuknij, aby zobaczyć dlaczego",
            savedTitle: "Zapisano w Magio",
            savedMessage: "Otwórz Magio, aby kontynuować w nowym szkicu.",
            failedTitle: "Nie udało się dołączyć w Magio",
            failedMessage: "Otwórz Magio, aby zobaczyć dlaczego.",
            ok: "OK"),
        "pt-BR": .init(
            openDraft: "Toque para abrir o rascunho no Magio",
            nothingTaken: "O Magio não conseguiu anexar isto. Toque para ver o motivo",
            savedTitle: "Salvo no Magio",
            savedMessage: "Abra o Magio para continuar em um novo rascunho.",
            failedTitle: "Não foi possível anexar no Magio",
            failedMessage: "Abra o Magio para ver o motivo.",
            ok: "OK"),
        "tr": .init(
            openDraft: "Taslağı Magio'da açmak için dokunun",
            nothingTaken: "Magio bunu ekleyemedi. Nedenini görmek için dokunun",
            savedTitle: "Magio'a kaydedildi",
            savedMessage: "Yeni bir taslakta devam etmek için Magio'ı açın.",
            failedTitle: "Magio'a eklenemedi",
            failedMessage: "Nedenini görmek için Magio'ı açın.",
            ok: "Tamam"),
        "uk": .init(
            openDraft: "Торкніться, щоб відкрити чернетку в Magio",
            nothingTaken: "Magio не вдалося це прикріпити. Торкніться, щоб побачити чому",
            savedTitle: "Збережено в Magio",
            savedMessage: "Відкрийте Magio, щоб продовжити в новій чернетці.",
            failedTitle: "Не вдалося прикріпити в Magio",
            failedMessage: "Відкрийте Magio, щоб побачити чому.",
            ok: "OK"),
        "zh-Hans": .init(
            openDraft: "轻点以在 Magio 中打开草稿",
            nothingTaken: "Magio 无法附加此内容。轻点查看原因",
            savedTitle: "已保存到 Magio",
            savedMessage: "打开 Magio 以在新草稿中继续。",
            failedTitle: "无法附加到 Magio",
            failedMessage: "打开 Magio 查看原因。",
            ok: "好"),
        "zh-Hant": .init(
            openDraft: "點一下以在 Magio 中開啟草稿",
            nothingTaken: "Magio 無法附加此內容。點一下查看原因",
            savedTitle: "已儲存到 Magio",
            savedMessage: "開啟 Magio 以在新草稿中繼續。",
            failedTitle: "無法附加到 Magio",
            failedMessage: "開啟 Magio 查看原因。",
            ok: "好"),
    ]
}
