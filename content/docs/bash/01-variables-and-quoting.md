---
title: Variables and quoting
description: Store values, use them safely and avoid the most common beginner bug.
updated: 2026-11-12
---

## Variables

There are no spaces around the `=` sign.

```bash
name="Sara"
echo "Hello, $name"
echo "Hello, ${name}!"
```

Use braces when the variable is followed by letters or digits.

## Quote your variables

Unquoted variables are split on spaces. That breaks anything with spaces in its name.

```bash
file="my notes.txt"
rm $file # [!code --]
rm "$file" # [!code ++]
```

> [!IMPORTANT]
> Quote every variable unless you have a reason not to. `"$var"` is almost always what you want.

## Command substitution

Capture the output of a command with `$(...)`:

```bash
today=$(date +%F)
echo "Backup for $today"
```

## Single and double quotes

| Quotes | Variables expanded | Use for |
| --- | --- | --- |
| `"double"` | Yes | Most strings |
| `'single'` | No | Exact text, patterns |
