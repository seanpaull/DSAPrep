# Nearby-duplicate

## Problem

Given an array of integers nums and an integer k, return true if the same value appears at two different indices that are at most k apart. Otherwise, return false.

```
hasNearbyDuplicate([4, 1, 7, 4], 3) // true: the 4s are at indices 0 and 3, which are 3 apart
hasNearbyDuplicate([4, 1, 7, 4], 2) // false: 3 apart is too far
hasNearbyDuplicate([4, 4, 7, 1], 3) // should be true
hasNearbyDuplicate([4, 1, 7, 4, 4], 1) // should be true
hasNearbyDuplicate([4, 1, 7, 4], 3)    // true
hasNearbyDuplicate([4, 1, 7, 4], 2)    // false
hasNearbyDuplicate([4, 4, 7, 1], 3)    // true
hasNearbyDuplicate([4, 1, 7, 4, 4], 1) // true
```

Essentially you pass an array to a function, the array can have no double recurring integers or it can have multiple, and you pass a value of k which is a window which those
double values occur. The occurrence of the doubles should occur at most in k, so it can occur less then the k value.

## Approach

### Brute force Method

My brute force method is to use nested loops where the first loop use a variable left that points to the first element in the list and the nested loop uses a variable right
to point to the next element. The nested loop would iterate through the list comparing if the values that are being pointed at are the same. If they are the same then we do a check where we do (right - left) <= k if this is true then return true if false then we iterate entirely through both loops until a true is found. If no true is found then false gets returned. 

Time Complexity - O(n<sup>2</sup>)
Space Complexity - O(1)

## What tripped me up

The initial input I didn't really think of an instance where there could have been more than one occurrence of a double I could have asked more questions about the inputs that would have been used

## Review log
`2026-12-24: I think 2 hints were used they were just asking of different approach for a different input that was not considered`s