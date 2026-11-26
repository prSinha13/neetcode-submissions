class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
      const n = nums.length;
      const a = nums;

      let c = 0;

      for(let i = 0 ; i< n ; i++){
        for(let j = 0; j<n ; j++){
            if(i !== j && a[i] === a[j]){
                c= c+1;
                if(c>0){
                    return true
                }
            }
        }
      }
      return false

    }
   
}
