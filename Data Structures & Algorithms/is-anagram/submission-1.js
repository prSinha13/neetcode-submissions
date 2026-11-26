class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        
        if(s.length !== t.length){
            return false;
        }

      return this.comparebothstringsMap(this.generateMap(s),this.generateMap(t))  
        
    }
    comparebothstringsMap(m1,m2){
            return (  m1.size === m2.size &&    Array.from(m1.keys()).every((key) => m1.get(key) === m2.get(key)))
    }
    generateMap(str){
        let map = new Map()

        for (let i of str){
            
            if(map.get(i)){
                map.set(i, map.get(i)+1)
            }else{
                map.set(i, 1)
            }
        }
        return map;
    }
    
}
