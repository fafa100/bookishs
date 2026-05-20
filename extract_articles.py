import os, re, json

encoding = 'utf-8'

new_articles = [
    'backyard-chickens-molting-guide',
    'backyard-chickens-broody-hens',
    'backyard-chickens-behavior-guide',
    'backyard-chickens-free-range-guide',
    'backyard-chickens-emergency-preparedness',
    'backyard-chickens-biosecurity',
    'backyard-chickens-travel-care',
    'backyard-chickens-egg-recipes',
    'urban-chicken-biosecurity',
    'urban-chicken-spring-care',
    'urban-chicken-autumn-care',
    'urban-chicken-pest-management',
    'urban-chicken-composting',
    'urban-chicken-community',
    'urban-chicken-sustainability',
    'urban-chicken-rooftop-coops',
    'backyard-chicken-coup-automation',
    'backyard-chicken-coup-materials',
    'backyard-chicken-coup-roofing',
    'backyard-chicken-coup-solar-lighting',
    'backyard-chicken-coup-drainage',
    'backyard-chicken-coup-elevated-designs',
    'backyard-chicken-coup-mobile-tractor',
    'backyard-chicken-coup-paint-finishing',
    'backyard-poultry-antibiotics-natural',
    'backyard-poultry-feed-recipes',
    'backyard-poultry-shelter-designs',
    'backyard-poultry-incubation-guide',
    'backyard-poultry-chicken-vs-duck',
    'backyard-poultry-fall-care',
    'backyard-poultry-spring-care',
    'backyard-poultry-flock-management',
    'backyard-chicken-pen-flooring-options',
    'backyard-chicken-pen-cover-options',
    'backyard-chicken-pen-rotation',
    'backyard-chicken-pen-automatic-doors',
    'backyard-chicken-pen-drainage',
    'backyard-chicken-pen-mobile-pen',
    'backyard-chicken-pen-security-locks',
    'backyard-chicken-pen-sun-positioning',
]

results = []
all_exist = True

for slug in new_articles:
    filepath = f'articles/{slug}.html'
    if not os.path.exists(filepath):
        print(f'MISSING: {filepath}')
        all_exist = False
        continue
    with open(filepath, 'r', encoding=encoding) as f:
        content = f.read()

    title_match = re.search(r'<title>(.*?)</title>', content)
    title = title_match.group(1) if title_match else 'NO TITLE'
    title = title.replace(' | Backyard Chicken Guide', '').strip()

    desc_match = re.search(r'<meta name="description" content="(.*?)"', content)
    desc = desc_match.group(1) if desc_match else 'NO DESC'

    keywords_match = re.search(r'<meta name="keywords" content="(.*?)"', content)
    keywords_str = keywords_match.group(1) if keywords_match else ''

    results.append({
        'slug': slug,
        'title': title,
        'desc': desc,
        'keywords': keywords_str
    })
    print(f'OK: {slug}')

if all_exist:
    print(f'\nAll 40 articles extracted successfully!')

# Save to json file for later use
with open('article_data.json', 'w', encoding=encoding) as f:
    json.dump(results, f, indent=2, ensure_ascii=False)
print('Data saved to article_data.json')
