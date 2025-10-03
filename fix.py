# fix_anvil_json.py
import json
# import re
# import sys

# sys.set_int_max_str_digits(100000)

def hex_to_number(hex_str):
    """Convert hex string to number, handling both '0x' prefix and raw numbers"""
    if isinstance(hex_str, str):
        if hex_str.startswith('0x'):
            return int(hex_str, 16)
        elif hex_str.isdigit():
            return int(hex_str)
    return hex_str

def convert_hex_strings(obj):
    """Recursively convert all hex strings in the object"""
    if isinstance(obj, dict):
        return {k: convert_hex_strings(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [convert_hex_strings(item) for item in obj]
    elif isinstance(obj, str):
        # Only convert if it looks like a hex number or pure digits
        if (obj.startswith('0x') and all(c in '0123456789abcdefABCDEF' for c in obj[2:])) or obj.isdigit():
            try:
                return hex_to_number(obj)
            except:
                return obj
        return obj
    else:
        return obj

# Read the original file
with open('tsender-deployed.json', 'r') as f:
    data = json.load(f)

# Convert all hex strings to numbers
converted_data = convert_hex_strings(data)

# Write the fixed file
with open('tsender-deployed-fixed.json', 'w') as f:
    json.dump(converted_data, f, indent=2)

print("Fixed file saved as 'tsender-deployed-fixed.json'")