---
title: C with GCC
description: Compile and run a C program with the GNU compiler.
updated: 2026-11-15
---

Install the compiler and basic build tools.

| Distro | Command |
| --- | --- |
| Debian, Ubuntu | `sudo apt install build-essential` |
| Fedora | `sudo dnf install gcc make` |
| Arch | `sudo pacman -S base-devel` |

## Hello, C

```c title="hello.c"
#include <stdio.h>

int main(void) {
    printf("Hello from C\n");
    return 0;
}
```

Compile with warnings turned on and run the result:

```bash
gcc -Wall -Wextra -o hello hello.c
./hello
```

## A tiny Makefile

```makefile title="Makefile"
CFLAGS = -Wall -Wextra -O2

hello: hello.c
	$(CC) $(CFLAGS) -o $@ $<

clean:
	rm -f hello
```

> [!WARNING]
> Makefiles need real tab characters before the commands, not spaces.
