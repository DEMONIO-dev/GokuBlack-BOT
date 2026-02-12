/* Created by https://github.com/DEMONIO-dev
import cheerio from 'cheerio'
import fetch from 'node-fetch'

/**
 * دالة جلب فصول المانجا من موقع Sekaikomik
 * مطور بواسطة: DEMONIO-dev
 */
async function sekaikomikDl(url) {
    try {
        let res = await fetch(url)
        if (!res.ok) throw new Error('فشل الوصول إلى الموقع')
        
        let $ = cheerio.load(await res.text())
        let data = $('script')
            .map((idx, el) => $(el).html())
            .toArray()
        
        // تصفية السكريبتات التي تحتوي على روابط الصور
        data = data.filter((v) => /wp-content/i.test(v))
        if (data.length === 0) throw new Error('لم يتم العثور على صور')
        
        // استخراج المصفوفة الخاصة بالصور
        data = eval(data[0].split('"images":')[1].split('}],')[0])
        return data.map((v) => encodeURI(v))
    } catch (e) {
        console.error('Error in SekaikomikDl:', e)
        return { error: 'حدث خطأ أثناء جلب المانجا' }
    }
}

/**
 * دالة تحميل الفيديوهات من فيسبوك عبر fdownloader
 * مطور بواسطة: DEMONIO-dev
 */
async function facebookDl(url) {
    try {
        let res = await fetch('https://fdownloader.net/')
        let $ = cheerio.load(await res.text())
        let token = $('input[name="__RequestVerificationToken"]').attr('value')
        
        let json = await (
            await fetch('https://fdownloader.net/api/ajaxSearch', {
                method: 'post',
                headers: {
                    cookie: res.headers.get('set-cookie'),
                    'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
                    referer: 'https://fdownloader.net/'
                },
                body: new URLSearchParams(Object.entries({ __RequestVerificationToken: token, q: url }))
            })
        ).json()
        
        let $$ = cheerio.load(json.data)
        let result = {}
        
        // استخراج روابط التحميل بناءً على الجودة (HD, SD)
        $$('.button.is-success.is-small.download-link-fb').each(function () {
            let quality = $$(this).attr('title').split(' ')[1]
            let link = $$(this).attr('href')
            if (link) result[quality] = link
        })
        
        if (Object.keys(result).length === 0) throw new Error('لم يتم العثور على روابط تحميل')
        return result
    } catch (e) {
        console.error('Error in FacebookDl:', e)
        return { error: 'فشل جلب فيديو الفيسبوك، تأكد من أن الرابط عام وليس خاص' }
    }
}

export { sekaikomikDl, facebookDl }

/**
 * GOKU BLACK BOT MD - Scrapers Engine
 * Powered by: https://github.com/DEMONIO-dev
 */
 