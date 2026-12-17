//! Builds the Rust code and saves it to js/logic-wasm.js. Run with: cargo run

use std::{env, fs, path::Path, process::Command};

const TARGET: &str = "wasm32-unknown-unknown";

fn base64(data: &[u8]) -> String {
    const CHARS: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::new();
    for part in data.chunks(3) {
        let n = (0..3).fold(0u32, |n, i| n << 8 | *part.get(i).unwrap_or(&0) as u32);
        for i in 0..4 {
            if i <= part.len() {
                out.push(CHARS[(n >> (18 - 6 * i) & 63) as usize] as char);
            } else {
                out.push('=');
            }
        }
    }
    out
}

fn main() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR"));
    let target_dir = root.join("target");
    let status = Command::new(env::var("CARGO").unwrap_or("cargo".into()))
        .current_dir(root)
        .args(["build", "--release", "--lib", "--target", TARGET, "--target-dir"])
        .arg(&target_dir)
        .status()
        .expect("could not start cargo");
    assert!(status.success(), "build failed, try: rustup target add {TARGET}");

    let wasm = fs::read(target_dir.join(TARGET).join("release/site_logic.wasm")).expect("no wasm file");
    let js = format!(
        "/* Made from rust/src/lib.rs by cargo run, don't edit by hand */\nwindow.LOGIC_WASM=\"{}\";\n",
        base64(&wasm)
    );
    fs::write(root.join("../js/logic-wasm.js"), js).expect("could not save js/logic-wasm.js");
    println!("Saved js/logic-wasm.js ({} bytes of WebAssembly)", wasm.len());
}
