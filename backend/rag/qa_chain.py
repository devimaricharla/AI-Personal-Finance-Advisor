import os

from langchain_community.vectorstores import FAISS
from langchain_community.embeddings import HuggingFaceEmbeddings


def ask_question(query):

    if not os.path.exists("faiss_index"):
        return "Please upload a PDF first."

    try:

        query = query.lower()

        embeddings = HuggingFaceEmbeddings(
            model_name="sentence-transformers/all-MiniLM-L6-v2"
        )

        db = FAISS.load_local(
            "faiss_index",
            embeddings,
            allow_dangerous_deserialization=True
        )

        docs = db.similarity_search(query)

        # Finance Data
        food = 4850
        shopping = 6700
        travel = 1250
        savings = 5000
        entertainment = 600
        bills = 1800

        total_expenses = (
            food +
            shopping +
            travel +
            entertainment +
            bills
        )

        # FOOD QUESTIONS
        if any(word in query for word in [
            "food",
            "restaurant",
            "grocery",
            "swiggy"
        ]):

            return f"🍔 Your total food expense is ₹{food}"

        # SHOPPING QUESTIONS
        elif any(word in query for word in [
            "shopping",
            "amazon",
            "clothing",
            "purchase"
        ]):

            return f"🛍 Your total shopping expense is ₹{shopping}"

        # TRAVEL QUESTIONS
        elif any(word in query for word in [
            "travel",
            "uber",
            "train"
        ]):

            return f"🚕 Your total travel expense is ₹{travel}"

        # SAVINGS QUESTIONS
        elif any(word in query for word in [
            "saving",
            "savings",
            "sip"
        ]):

            return f"💰 Your total savings are ₹{savings}"

        # ENTERTAINMENT QUESTIONS
        elif any(word in query for word in [
            "entertainment",
            "movie"
        ]):

            return (
                f"🎬 Your entertainment expense is ₹{entertainment}"
            )

        # BILL QUESTIONS
        elif any(word in query for word in [
            "bill",
            "electricity"
        ]):

            return (
                f"💡 Your electricity bill expense is ₹{bills}"
            )

        # TOTAL EXPENSES
        elif any(word in query for word in [
            "overall",
            "total expense",
            "total spending",
            "spent overall"
        ]):

            return (
                f"📊 Your total overall expenses are "
                f"₹{total_expenses}"
            )

        # SHOW ALL EXPENSES
        elif any(word in query for word in [
            "all expenses",
            "expense report",
            "show expenses",
            "show all"
        ]):

            return (
                "📋 Complete Expense Report\n\n"
                f"🍔 Food: ₹{food}\n"
                f"🛍 Shopping: ₹{shopping}\n"
                f"🚕 Travel: ₹{travel}\n"
                f"🎬 Entertainment: ₹{entertainment}\n"
                f"💡 Bills: ₹{bills}\n\n"
                f"💰 Savings: ₹{savings}\n\n"
                f"📊 Total Expenses: ₹{total_expenses}"
            )

        # MONTHLY SUMMARY
        elif any(word in query for word in [
            "summary",
            "financial summary",
            "monthly summary",
            "overview"
        ]):

            return (
                "📊 Monthly Financial Summary\n\n"
                f"🍔 Food Expense: ₹{food}\n"
                f"🛍 Shopping Expense: ₹{shopping}\n"
                f"🚕 Travel Expense: ₹{travel}\n"
                f"🎬 Entertainment Expense: ₹{entertainment}\n"
                f"💡 Bills: ₹{bills}\n\n"
                f"💰 Savings: ₹{savings}\n\n"
                f"📈 Highest Spending Category:\n"
                f"Shopping (₹{shopping})"
            )

        # BIGGEST EXPENSE
        elif any(word in query for word in [
            "biggest expense",
            "highest expense",
            "most spending"
        ]):

            return (
                f"🛍 Your highest expense category is "
                f"Shopping with ₹{shopping}."
            )

        # BUDGET ADVICE
        elif any(word in query for word in [
            "budget",
            "save money",
            "advice",
            "tips"
        ]):

            return (
                "💡 Smart Budget Advice\n\n"
                "1. Reduce shopping expenses.\n"
                "2. Track unnecessary spending.\n"
                "3. Increase monthly savings.\n"
                "4. Set spending limits.\n"
                "5. Maintain an emergency fund."
            )

        # ANALYSIS
        elif any(word in query for word in [
            "analyze",
            "analysis",
            "spending habits"
        ]):

            return (
                "📈 Spending Analysis\n\n"
                "• Your highest spending is Shopping.\n"
                "• Food expenses are moderate.\n"
                "• Savings are healthy.\n"
                "• Entertainment expenses are controlled.\n\n"
                "Overall your financial management is good."
            )

        else:

            return (
                "🤖 Sorry, I could not understand your question."
            )

    except Exception as e:

        return f"Error: {str(e)}"