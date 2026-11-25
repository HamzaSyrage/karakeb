---
title: Why you should quote your shell variables
description: One pair of quotes prevents a whole class of nasty bugs in Bash scripts.
author: Karakeb team
tags: [bash, scripting]
---

Most Bash bugs I have seen come from the same place: a variable that was not quoted.

## What goes wrong

When Bash expands `$var` without quotes, it splits the result on whitespace and then expands wildcards in each piece.

```bash
dir="My Projects"
ls $dir
```

That runs `ls My Projects`, which looks for two folders called `My` and `Projects`. The fix is one pair of quotes:

```bash
ls "$dir"
```

## When it gets dangerous

The same rule applies to commands that delete things.

```bash
rm -rf $build_dir/
```

If `build_dir` is empty, this becomes `rm -rf /`. Modern systems guard against that exact case, but the habit that protects you is the same:

```bash
rm -rf "${build_dir:?}/"
```

The `:?` makes the script stop with an error if the variable is empty or unset.

## A short checklist

- Quote every `$variable` and `$(command)`
- Use `set -u` so unset variables are errors
- Run `shellcheck` on every script you write

It takes a minute and it will save you hours.
