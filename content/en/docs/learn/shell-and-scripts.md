---
title: "Shell and scripts"
description: "Variables, quoting, loops and scripts that fail safely."
order: 7
---

The shell is the program that reads your commands. Bash is the most common shell; POSIX `sh` is the portable baseline.

## Variables and quoting

~~~shell
name="Karakeb"
echo "$name"
echo '$name'       # literal
echo "${name}s"    # braces separate the name
~~~

Always quote variable expansions in scripts: `"$file"`, not `$file`. Unquoted values split on spaces and can turn into options.

## Conditionals and loops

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

Use `[[ ... ]]` in Bash for pattern matching and safer tests. Use `[ ... ]` in POSIX scripts.

## A safe script skeleton

~~~bash
#!/usr/bin/env bash
set -euo pipefail

main() {
  local target="${1:-.}"
  echo "working on $target"
}

main "$@"
~~~

- `set -e` stops on errors.
- `set -u` stops on undefined variables.
- `set -o pipefail` catches failures inside pipes.
- `main "$@"` passes arguments unchanged.

## Functions and exit codes

~~~bash
check() {
  command -v "$1" >/dev/null 2>&1 || {
    echo "$1 is missing" >&2
    return 1
  }
}
~~~

Every command returns an exit code. `0` means success. Check `$?` right after a command, or use `||` and `&&`.

## Scheduling

~~~shell
crontab -e        # per-user cron
systemctl list-timers
~~~

For a task that must survive reboots and log properly, a systemd timer is usually better than cron.

## Rules of thumb

- Test destructive scripts on a copy first.
- Print what you are about to do before doing it.
- Never parse `ls` output; use globs or `find -print0`.
- Keep scripts in version control.
