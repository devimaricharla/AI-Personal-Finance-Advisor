from agents.tools import (
    analyze_expenses,
    savings_plan,
    investment_advice
)

class FinanceAgent:

    def run(self, task, data):

        if task == "expenses":
            return analyze_expenses(data)

        elif task == "savings":
            return savings_plan(
                data["income"],
                data["expenses"]
            )

        elif task == "investment":
            return investment_advice(data["age"])

        return "Task not recognized"