editor.addEventListener("input", () => { history.replaceState( null, "", "#" + encodeURIComponent(editor.innerText) ); });
