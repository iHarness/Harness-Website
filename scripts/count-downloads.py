"""Update the public, aggregate installer counts at release time."""
import datetime
import json
import pathlib
import subprocess

def totals(pages):
    names = {'Harness.ipa': 'iphone', 'Harness-Windows-x64.exe': 'windows', 'Harness-Linux-amd64.deb': 'linux'}
    counts = dict.fromkeys(names.values(), 0)
    for releases in pages:
        for release in releases:
            if release['draft'] or release['prerelease']:
                continue
            for asset in release['assets']:
                if asset['name'] in names:
                    counts[names[asset['name']]] += asset['download_count']
    return counts

if __name__ == '__main__':
    pages = []
    while True:
        page = json.loads(subprocess.check_output(['gh', 'api', f'repos/iHarness/Harness-Website/releases?per_page=100&page={len(pages)+1}']))
        pages.append(page)
        if len(page)<100:
            break
    counts = totals(pages)
    counts['date'] = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    pathlib.Path(__file__).resolve().parent.parent.joinpath('downloads.json').write_text(json.dumps(counts)+'\n')
