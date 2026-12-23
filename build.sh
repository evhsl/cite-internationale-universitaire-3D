#!/bin/sh
# Assemble src/ dans index.html
cd "$(dirname "$0")/src" || exit 1
{ cat head.html; echo '<script>{'; cat data.js app.js mat.js houses.js trio.js lot2.js lot3.js lot4.js lot5.js lot6.js lot7.js lot8.js parc.js alentours.js relief.js plan.js walk.js scene.js; echo '}</script></body></html>'; } > ../index.html
