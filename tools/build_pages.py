"""Build all generated pages. Run from anywhere: python3 tools/build_pages.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import p_index, p_services, p_transparency, p_samples

for mod in (p_index, p_services, p_transparency, p_samples):
    mod.build()
print("ok")
