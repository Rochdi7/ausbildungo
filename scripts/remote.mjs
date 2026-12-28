/** Shell script the web host runs: unpack the upload next to the site, then make the site folder identical to it.
 *  Refuses a folder that holds anything not uploaded by this project. */
export function remoteScript(path) {
  if (!/^[\w.-]+(\/[\w.-]+)*$/.test(path) || path.split('/').includes('..') || !path.split('/').includes('public_html'))
    throw new Error('HOST_PATH must look like domains/your-domain.de/public_html');
  return `set -e
site="$HOME/${path}"; new="$HOME/.ausbildungo-upload"
[ -d "$site" ] || { echo "Folder $site does not exist." >&2; exit 1; }
if [ ! -f "$site/.ausbildungo" ] && [ -n "$(ls -A "$site" | grep -vxE 'default\\.php|\\.well-known|cgi-bin' || true)" ]; then
  echo "$site already contains other files. Empty it first, or choose another folder." >&2; exit 1
fi
rm -rf "$new"; mkdir "$new"; tar -xzf - -C "$new"
[ -f "$new/index.html" ] && [ -f "$new/.ausbildungo" ] || { echo "Upload is incomplete." >&2; exit 1; }
rsync -a --delete --exclude /.well-known --exclude /cgi-bin "$new/" "$site/"
rm -rf "$new"; echo "Site updated."`;
}
