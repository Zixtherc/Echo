#[tauri::command]
fn save_scene(scene_key: String, scene_data: serde_json::Value) -> Result<(), String> {
    let manifest_dir = std::path::PathBuf::from(env!("CARGO_MANIFEST_DIR"));
    let path = manifest_dir.join("../../pc/config/commands.json");

    let mut root: serde_json::Value = if path.exists() {
        let content = std::fs::read_to_string(&path)
            .map_err(|e| format!("Не удалось прочитать {:?}: {}", path, e))?;

        if content.trim().is_empty() {
            serde_json::json!({})
        } else {
            serde_json::from_str(&content)
                .map_err(|e| format!("Ошибка в структуре JSON: {}", e))?
        }
    } else {
        serde_json::json!({})
    };

    if root.get("scenes").is_none() {
        root["scenes"] = serde_json::json!({});
    }

    root["scenes"][scene_key] = scene_data;

    let pretty = serde_json::to_string_pretty(&root)
        .map_err(|e| format!("Ошибка форматирования: {}", e))?;

    std::fs::write(&path, pretty)
        .map_err(|e| format!("Не удалось записать файл: {}", e))?;

    Ok(())
}
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save_scene])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
