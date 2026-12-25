function hasNearbyDuplicate(arr, k) {
    for(let left = 0; left < arr.length; left++){
        for(let right = left+1; right < arr.length; right++){
            if((arr[left] === arr[right])&&(right-left <= k)){
                return true;
            }
        }
    }

    return false;
}

module.exports = { hasNearbyDuplicate };