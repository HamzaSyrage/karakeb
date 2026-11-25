---
title: "الصدفة والسكربتات"
description: "المتغيرات والاقتباس والحلقات والسكربتات التي تفشل بأمان."
order: 7
---

الصدفة البرنامج الذي يقرأ أوامرك. Bash أشهر صدفة؛ و POSIX `sh` هي الأساس المحمول.

## المتغيرات والاقتباس

~~~shell
name="Karakeb"
echo "$name"
echo '$name'       # حرفي
echo "${name}s"    # الأقواس تفصل الاسم
~~~

اقتبس توسعات المتغيرات دائماً في السكربتات: `"$file"` لا `$file`. القيم غير المقتبسة تنقسم على المسافات وقد تتحول إلى خيارات.

## الشروط والحلقات

~~~shell
if [ -f "$file" ]; then
  echo "exists"
elif [ -d "$file" ]; then
  echo "directory"
else
  echo "missing"
fi

for f in *.txt; do
  echo "$f"
done

while read -r line; do
  echo "$line"
done < list.txt
~~~

استخدم `[[ ... ]]` في Bash لمطابقة الأنماط واختبارات أأمن. واستخدم `[ ... ]` في سكربتات POSIX.

## هيكل سكربت آمن

~~~bash
#!/usr/bin/env bash
set -euo pipefail

main() {
  local target="${1:-.}"
  echo "working on $target"
}

main "$@"
~~~

- `set -e` يتوقف عند الأخطاء.
- `set -u` يتوقف عند المتغيرات غير المعرفة.
- `set -o pipefail` يلتقط الفشل داخل الأنابيب.
- `main "$@"` يمرر الوسائط كما هي.

## الدوال وأكواد الخروج

~~~bash
check() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "$1 is missing" >&2
    return 1
  }
}
~~~

كل أمر يعيد كود خروج. `0` يعني النجاح. افحص `$?` مباشرة بعد الأمر، أو استخدم `||` و `&&`.

## الجدولة

~~~shell
crontab -e        # كرون لكل مستخدم
systemctl list-timers
~~~

لمهمة يجب أن تصمد بعد إعادة الإقلاع وتُسجّل جيداً، مؤقّت systemd أفضل عادةً من cron.

## قواعد عامة

- جرّب السكربتات المدمّرة على نسخة أولاً.
- اطبع ما تنوي فعله قبل فعله.
- لا تحلّل خرج `ls`؛ استخدم globs أو `find -print0`.
- أبقِ السكربتات تحت إدارة الإصدارات.
