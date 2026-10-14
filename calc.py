while True:
    num1 = float(input("Enter first Number: "))
    num2 = float(input("enter second Number:"))
    operation =(input("Choose your Operation:"))

    if operation == "+":
        print(num1+num2)
    elif operation == "-":
        print(num1-num2)
    elif operation == "/":
        print(num1/num2)
    elif operation == "*":
        print(num1*num2)
    elif operation =="%":
        print(num1%num2)
    else:
        print ("enter a valid number:")

  
