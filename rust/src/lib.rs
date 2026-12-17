//! Site logic: turns weather data into the line shown on the Home page.
//! Compiled to WebAssembly and used by js/logic.js.

/// Name for an Open-Meteo weather code.
pub fn weather_name(code: i32) -> &'static str {
    match code {
        0 => "Clear",
        1 => "Mainly clear",
        2 => "Partly cloudy",
        3 => "Overcast",
        45 | 48 => "Fog",
        51..=57 => "Drizzle",
        61..=67 => "Rain",
        71..=77 => "Snow",
        80..=82 => "Rain showers",
        85 | 86 => "Snow showers",
        c if c >= 95 => "Thunderstorm",
        _ => "Unknown",
    }
}

/// Rounds halves up, like the temperature on the page.
fn round(n: f64) -> i32 {
    (n + 0.5).floor() as i32
}

/// Line like "Rain, 3° to 9°". The range is left out if either number is missing (NaN).
pub fn weather_line(code: i32, min: f64, max: f64) -> String {
    let name = weather_name(code);
    if min.is_nan() || max.is_nan() {
        return name.to_string();
    }
    format!("{name}, {}° to {}°", round(min), round(max))
}

/// Functions the browser calls. The text is left in a buffer for JavaScript to read.
#[cfg(target_arch = "wasm32")]
mod browser {
    use std::ptr::addr_of_mut;

    const SIZE: usize = 128;
    static mut BUFFER: [u8; SIZE] = [0; SIZE];

    #[no_mangle]
    pub extern "C" fn buffer() -> *mut u8 {
        addr_of_mut!(BUFFER) as *mut u8
    }

    /// Returns the length of the text.
    #[no_mangle]
    pub extern "C" fn weather_text(code: i32, min: f64, max: f64) -> usize {
        let line = super::weather_line(code, min, max);
        let len = line.len().min(SIZE);
        // only one call runs at a time, so nothing else is using the buffer
        unsafe { std::ptr::copy_nonoverlapping(line.as_ptr(), buffer(), len) };
        len
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn names() {
        assert_eq!(weather_name(3), "Overcast");
        assert_eq!(weather_name(63), "Rain");
        assert_eq!(weather_name(99), "Thunderstorm");
        assert_eq!(weather_name(10), "Unknown");
    }

    #[test]
    fn lines() {
        assert_eq!(weather_line(63, 3.2, 9.1), "Rain, 3° to 9°");
        assert_eq!(weather_line(71, -2.5, -0.3), "Snow, -2° to 0°");
        assert_eq!(weather_line(0, f64::NAN, 9.0), "Clear");
    }
}
