---
title: Rust with rustup
description: Install the Rust toolchain and create a project with Cargo.
updated: 2026-11-16
---

The official installer is `rustup`. It works the same on every distro and does not need root.

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

Open a new terminal, then check it worked:

```bash
rustc --version
cargo --version
```

## Your first project

```bash
cargo new hello
cd hello
cargo run
```

```rust title="src/main.rs"
fn main() {
    let items = ["bash", "python", "rust"];
    for item in items {
        println!("Hello from {item}");
    }
}
```

> [!TIP]
> `cargo check` verifies your code compiles without producing a binary, and it is much faster than a full build.
