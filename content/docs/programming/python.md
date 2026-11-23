---
title: Python
description: Install Python, make a virtual environment and run a script.
updated: 2026-11-15
---

Most distros ship with Python 3 already.

```bash
python3 --version
```

## Use a virtual environment

A virtual environment keeps each project's packages separate from the system.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests
```

If the `venv` module is missing on Debian or Ubuntu, install it first:

```bash
sudo apt install python3-venv
```

## A first script

```python title="hello.py"
import sys


def greet(name: str) -> str:
    return f"Hello, {name}"


if __name__ == "__main__":
    print(greet(sys.argv[1] if len(sys.argv) > 1 else "world"))
```

```bash
python3 hello.py Sara
```

> [!NOTE]
> Leave the environment with `deactivate`. Add `.venv` to your `.gitignore`.
