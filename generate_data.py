import csv
import json
import statistics
import os

input_file = r'c:\Personal\Semester 6\NLP\pengadaan-indobert-web\backend\data\dataset_gabungan.csv'
output_file = r'c:\Personal\Semester 6\NLP\pengadaan-indobert-web\dashboard_summary.json'

total_data = 0
label_distribution = {'low': 0, 'med': 0, 'high': 0, 'absurd': 0}
jenis_pengadaan_distribution = {}
metode_distribution = {}
pagu_list = []
sample_data_dict = {'low': [], 'med': [], 'high': [], 'absurd': []}

print(f"Reading dataset from {input_file}...")

try:
    with open(input_file, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            total_data += 1
            
            # Label
            label = row.get('tags.isInappropriate', '').strip()
            if label in label_distribution:
                label_distribution[label] += 1
            
            # Jenis Pengadaan
            jenis = row.get('jenisPengadaan', '').strip()
            if jenis:
                jenis_pengadaan_distribution[jenis] = jenis_pengadaan_distribution.get(jenis, 0) + 1
                
            # Metode
            metode = row.get('metode', '').strip()
            if metode:
                metode_distribution[metode] = metode_distribution.get(metode, 0) + 1
                
            # Pagu
            pagu_str = row.get('pagu', '')
            try:
                pagu = float(pagu_str)
                pagu_list.append(pagu)
            except ValueError:
                pass
                
            # Sample Data (max 5 per label)
            if label in sample_data_dict and len(sample_data_dict[label]) < 5:
                sample_data_dict[label].append({
                    'paket': row.get('paket', ''),
                    'jenisPengadaan': jenis,
                    'metode': metode,
                    'pagu': row.get('pagu', ''),
                    'lembaga': row.get('lembaga', ''),
                    'label': label
                })

        sample_data = []
        for lbl in ['low', 'med', 'high', 'absurd']:
            sample_data.extend(sample_data_dict[lbl])

    print("Calculating pagu summary...")
    pagu_list.sort()
    
    mean_pagu = sum(pagu_list) / len(pagu_list) if pagu_list else 0
    max_pagu = pagu_list[-1] if pagu_list else 0
    median_pagu = 0
    if pagu_list:
        n = len(pagu_list)
        if n % 2 == 0:
            median_pagu = (pagu_list[n//2 - 1] + pagu_list[n//2]) / 2.0
        else:
            median_pagu = pagu_list[n//2]
            
    summary = {
        'total_data': total_data,
        'label_distribution': label_distribution,
        'jenis_pengadaan_distribution': dict(sorted(jenis_pengadaan_distribution.items(), key=lambda x: x[1], reverse=True)[:10]),
        'metode_distribution': dict(sorted(metode_distribution.items(), key=lambda x: x[1], reverse=True)[:10]),
        'pagu_summary': {
            'mean': mean_pagu,
            'median': median_pagu,
            'max': max_pagu
        },
        'sample_data': sample_data
    }

    with open(output_file, 'w', encoding='utf-8') as out_f:
        json.dump(summary, out_f, indent=2)

    print(f"Success! Output saved to {output_file}")

except Exception as e:
    print(f"Error: {e}")
