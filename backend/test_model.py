import google.generativeai as genai

genai.configure(api_key="AIzaSyCwX5qYWq68WZ_Il_TUMyjhWpljck9HUNo")

models = genai.list_models()

for model in models:
    print(model.name)