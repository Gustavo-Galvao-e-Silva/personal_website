"""Sample 2: exact eigenvalues of the Fibonacci matrix. render.sh saves what this prints."""
import panchi as pan

F = pan.Matrix([[1, 1], [1, 0]])
result = pan.eigen(F)
print(result)

phi = result.eigenvalues[-1]
print(phi**2)
print(phi**2 == phi + 1)
